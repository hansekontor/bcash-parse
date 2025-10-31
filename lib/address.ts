import { Big } from 'big.js';
import { parseTx, parseValue } from './tx';
import { 
    type IndexerTx,
    type ParsedInput,
    type ParsedOutput,
    type ParsedAddressTx, 
} from './types';

export function parseAddressTxs(address: string, txs: IndexerTx[], tokenId: string): ParsedAddressTx[] {
    const parsedAddressTxs = [];
    for (const tx of txs) {
        // parse and format tx
        const parsedTx = parseTx(tx, tokenId);

        // add token delta 
        const addressInputs = parsedTx.parsedInputs.filter((input: ParsedInput) => input.address === address);
        const rawAddressInputAmount = addressInputs.reduce((accumulator: Big, input: ParsedInput) => accumulator.plus(Big(input.value.raw)), Big(0));

        const addressOutputs = parsedTx.parsedOutputs.filter((output: ParsedOutput) => output.address === address);
        const rawAddressOutputAmount = addressOutputs.reduce((accumulator: Big, output: ParsedOutput) => accumulator.plus(Big(output.value.raw)), Big(0));
        
        const rawAddressDelta = rawAddressOutputAmount.minus(rawAddressInputAmount);
        const addressDelta = +rawAddressDelta.toNumber();
        const tokenDelta = parseValue(tx.slpToken?.decimals ?? 4, addressDelta);

        const parsedAddressTx = {
            ...parsedTx,
            tokenDelta
        };

        parsedAddressTxs.push(parsedAddressTx);
    }

    return parsedAddressTxs;
}