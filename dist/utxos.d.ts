import { IndexerCoin } from './types';
export declare function getBalances(utxos: IndexerCoin[], tokenId: string): {
    ecash: {
        raw: number;
        formatted: number;
    };
    token: {
        raw: number;
        formatted: number;
    };
};
