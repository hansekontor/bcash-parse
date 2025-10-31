import { IndexerTx, ParsedTx } from './types';
export declare function parseTx(tx: IndexerTx, tokenId: string): ParsedTx;
export declare function parseValue(decimals: number, rawAmount: number): {
    raw: number;
    formatted: number;
};
