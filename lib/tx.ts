import { Big } from 'big.js';
import { encodeCashAddress } from 'ecashaddrjs';
// @ts-expect-error
import bio from 'bufio';
// @ts-ignore
import Hash160 from './bcrypto/hash160';
import { 
    type IndexerTx,
    type IndexerInput, 
    type IndexerOutput,
    type IndexerSlpInput,
    type IndexerSlpOutput,
    type ParsedSigScript,
    type ParsedTx,
    type ParsedInput,
    type ParsedOutput,
} from "./types";

export function parseTx(tx: IndexerTx, tokenId: string): ParsedTx {
    let sigScript, parsedSigScript;

    const slpType = tx.outputs[1].slp?.type || "BURN";

    // add optional mint data
    if (slpType == "MINT") {
        sigScript = tx.inputs[0].script;
        const sigScriptBuf = Buffer.from(sigScript, 'hex');
        parsedSigScript = parseSigScript(sigScriptBuf);
    } 

    // collect input amount
    const indexedInputs = tx.inputs.map((input: IndexerInput, index: number) => {
        return {
            ...input,
            index
        }
    });
    const tokenInputs = indexedInputs.filter((input: IndexerInput): input is Required<IndexerSlpInput> => input.coin.slp?.tokenId === tokenId);
    const parsedInputs = tokenInputs.map((input: IndexerSlpInput): ParsedInput => {
        const parsedSlpValue = parseValue(tx.slpToken?.decimals  ?? 4, Number(input.coin.slp.value));
        return {
            index: input.index,
            address: input.coin.address,
            value: parsedSlpValue,
            tokenId: input.coin.slp.tokenId
        }
    });
    const inputAmount = tokenInputs.reduce(
        (amount: Big, input: IndexerSlpInput) => 
            amount.plus(Big(input.coin.slp.value)), 
            Big(0)
    );

    // collect output amount
    const tokenOutputs = tx.outputs.filter((output: IndexerOutput): output is Required<IndexerSlpOutput> => output.slp?.tokenId === tokenId);
    const parsedOutputs = tokenOutputs.map((output: IndexerSlpOutput): ParsedOutput => {
        const parsedSlpValue = parseValue(tx.slpToken?.decimals ?? 4, Number(output.slp.value));

        return {
            index: output.slp.vout,
            address: output.address,
            value: parsedSlpValue,
            tokenId: output.slp.tokenId,
            type: output.slp.type
        }
    })
    const outputAmount = tokenOutputs.reduce(
        (amount: Big, output: IndexerSlpOutput) =>
            amount.plus(Big(output.slp.value)),
            Big(0)
    );

    // get burn data
    const rawTokenDelta = inputAmount.minus(outputAmount);
    const rawTokensBurned = rawTokenDelta.gt(0) ? rawTokenDelta : Big(0);

    // get mint data
    let rawTokensMinted = Big(0);
    if (parsedSigScript) {
        rawTokensMinted = outputAmount;
    } 

    // get send data
    let rawTokensSent = Big(0);
    if (slpType === "SEND") {
        const sendOutputs = parsedOutputs.filter((output: ParsedOutput)  => output.type === "SEND");
        rawTokensSent = sendOutputs.reduce((accumulator: Big, output: ParsedOutput) => accumulator.plus(Big(output.value.raw)),  Big(0));
    }

    const tokensMinted = parseValue(tx.slpToken?.decimals ?? 4, rawTokensMinted.toNumber());
    const tokensBurned = parseValue(tx.slpToken?.decimals ?? 4, rawTokensBurned.toNumber());
    const tokensSent = parseValue(tx.slpToken?.decimals ?? 4, rawTokensSent.toNumber());

    const tokenOutput = {
        sent: tokensSent,
        minted: tokensMinted,
        burned: tokensBurned
    }

    const parsedTx: ParsedTx= {
        ...tx,
        tokenOutput,
        type: slpType,
        parsedInputs,
        parsedOutputs
    };

    // add optional mint data
    if (slpType == "MINT") {
        parsedTx.sigScript = sigScript;
        parsedTx.parsedSigScript = parsedSigScript;
    } 

    return parsedTx;
}

function parseSigScript(sigScript: Buffer): ParsedSigScript {
    // console.log("sigScript", sigScript.toString('hex'));
    const br = bio.read(sigScript);
    const minterSigLength = br.readU8();
    br.readBytes(minterSigLength); // minter sig
    const minterPubkeyLength = br.readU8();
    const minterPubkey = br.readBytes(minterPubkeyLength);
    const minteraddress = getAddress(minterPubkey);
    br.readU8(); // next 2 bytes
    br.readU16(); // preimage length
    br.readU32(); // version
    br.readBytes(32); // hash prevouts
    br.readBytes(32); // hash sequence
    br.readBytes(32); // outpoint hash
    br.readU32(); // outpoint vout
    const outscriptLength = br.readU8();
    br.readBytes(outscriptLength); // outscript
    br.readU64(); // input value
    br.readU32(); // input sequence
    br.readBytes(32); // output
    br.readU32(); // nlocktime
    br.readU32(); // sighashtype
    
    const authCodeEndLengthLength = br.readU8();
    let authCodeEndLength;
    if (authCodeEndLengthLength === 76) {
        authCodeEndLength = br.readU8();
    } else {
        authCodeEndLength = br.readU16();
    }
    const authCodeEnd = br.readBytes(authCodeEndLength);

    const authReader = bio.read(authCodeEnd);
    const signaturehexLength = authReader.readU8();
    const signaturehexBuf = authReader.readBytes(signaturehexLength);
    const signaturehex = signaturehexBuf.toString('hex');
    const signatureb64 =  signaturehexBuf.toString('base64');
    const mintidBuf = authReader.readBytes(6);
    const mintid = mintidBuf.toString();
    authReader.readBytes(20); // minter pubkey hash
    const stamptxidBuf = authReader.readHash().reverse();
    const stamptxid = stamptxidBuf.toString('hex');
    const stampvout = authReader.readU32();
    const txSerializedOutputs = authReader.readBytes(authReader.getSize() - authReader.offset);
    const rawoutputs = txSerializedOutputs.toString('hex');
    
    const outputsReader = bio.read(txSerializedOutputs);
    const outputs = [];
    while (outputsReader.getSize() > outputsReader.offset) {
        const value = outputsReader.readI64();
        const scriptBuf = outputsReader.readVarBytes();
        // console.log("scriptBuf", scriptBuf);
        const script = scriptBuf.toString('hex');
        outputs.push({value, script});
    }
    br.readU8();
    const authcodeStartLength = br.readU16();
    const authcodeStart = br.readBytes(authcodeStartLength);
    const authcodeBuf = Buffer.concat([authcodeStart, authCodeEnd]);
    const authcode = authcodeBuf.toString('base64');
    const authStartReader = bio.read(authcodeStart);
    const authpubkeyBuf = authStartReader.readBytes(33);
    const authpubkey = authpubkeyBuf.toString('hex');
    let merkleproof = [];
    for (let i = 0; i < 7; i++) {
        const order = authStartReader.readBytes(1).toString('hex');
        const hash = authStartReader.readBytes(32).toString('hex');
        merkleproof.push({order, hash});
    }
    br.readU8();
    br.readVarBytes(); // rest

    return {
        authcode,
        authpubkey,
        minteraddress,
        merkleproof,
        mintid,
        stamptxid,
        stampvout,
        signaturehex,
        signatureb64,
        outputs,
        rawoutputs
    };
}

function getAddress(pubkey: Buffer) {
    // console.log("getAddress pubkey", pubkey.toString('hex'));
    const pkhash = Hash160.digest(pubkey);
    // console.log("getAddress pkhash", pkhash);
    const prefix = "ecash";
    const type = "p2pkh";
    const address = encodeCashAddress(prefix, type, pkhash);
// console.log("getAddress address", address);
    return address;
}

export function parseValue(decimals: number, rawAmount: number) {

    const bigAmount = Big(rawAmount);
    const divisor = Big(10).pow(decimals);
    const amount = bigAmount.div(divisor);

    return {
        raw: bigAmount.toNumber(),
        formatted: amount.toNumber()
    }    
}
