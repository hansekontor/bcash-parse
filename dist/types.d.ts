export type ParsedTx = IndexerTx & ParsedData;
type ParsedData = {
    sigScript?: string;
    parsedSigScript?: ParsedSigScript;
    tokenOutput: TokenOutput;
    type: string;
    parsedInputs: ParsedInput[];
    parsedOutputs: ParsedOutput[];
};
export type IndexerTx = {
    hash: string;
    fee: number;
    rate: number;
    mtime: number;
    height: number;
    block: string;
    time: number;
    index: number;
    version: number;
    inputs: IndexerInput[];
    outputs: IndexerOutput[];
    locktime: number;
    hex: string;
    slpToken?: SlpToken;
    confirmations: number;
};
export type IndexerInput = {
    prevout: IndexerPrevout;
    script: string;
    sequence: number;
    coin: IndexerCoin;
    index?: number;
};
export type ParsedInput = {
    index: number;
    address: string;
    value: ParsedValue;
    tokenId: string;
};
export type ParsedOutput = {
    index: number;
    address: string;
    value: ParsedValue;
    tokenId: string;
    type: string;
};
export type TokenOutput = {
    burned: ParsedValue;
    minted: ParsedValue;
    sent: ParsedValue;
};
type ParsedValue = {
    raw: number;
    formatted: number;
};
export type IndexerOutput = {
    value: number;
    script: string;
    address: string | null;
    slp?: IndexerSlp;
};
type WithRequired<T, K extends keyof T> = T & {
    [P in K]-?: T[P];
};
type IndexerSlpCoin = WithRequired<IndexerCoin, 'slp'>;
export type IndexerSlpInput = IndexerInput & {
    coin: IndexerSlpCoin;
    index: number;
};
export type IndexerSlpOutput = WithRequired<IndexerOutput, 'slp'> & {
    address: string;
};
type SlpToken = {
    tokenId: string;
    ticker: string;
    name: string;
    uri: string;
    hash: string;
    decimals: number;
    version: number;
    vaultScriptHash: string;
};
type IndexerPrevout = {
    hash: string;
    index: number;
};
export type IndexerCoin = {
    version: number;
    height: number;
    value: number;
    script: string;
    address: string;
    coinbase: boolean;
    hash: string;
    index: number;
    slp?: IndexerSlp;
};
type IndexerSlp = {
    vout: number;
    tokenId: string;
    value: string;
    type: string;
    version: number;
};
export type ParsedSigScript = {
    authcode: string;
    authpubkey: string;
    minteraddress: string;
    merkleproof: MerkleProof[];
    mintid: string;
    stamptxid: string;
    stampvout: number;
    signaturehex: string;
    signatureb64: string;
    outputs: SigScriptOutput[];
    rawoutputs: string;
};
type MerkleProof = {
    order: string;
    hash: string;
};
export type SigScriptOutput = {
    value: number;
    script: string;
};
export type ParsedAddressTx = ParsedTx & {
    tokenDelta: ParsedValue;
};
export {};
