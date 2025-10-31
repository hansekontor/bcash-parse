import { Big } from 'big.js';
import  { type IndexerCoin } from './types';
import { parseValue } from './tx';

export function getBalances(utxos: IndexerCoin[], tokenId: string) {
    let bigSatoshiBalance = Big(0);
    let bigTokenBalance = Big(0);

    for (const utxo of utxos) {
        if (utxo.slp) {
            const hasToken = utxo.slp.tokenId === tokenId;
            if (hasToken) {
                const bigTokenValue = Big(utxo.slp.value);
                bigTokenBalance = bigTokenBalance.plus(bigTokenValue);
            }
        } else {
            // only count satoshis if not token dust
            const bigSatoshiValue = Big(utxo.value);
            bigSatoshiBalance = bigSatoshiBalance.plus(bigSatoshiValue);           
        }
    }

    const satoshiBalance = bigSatoshiBalance.toNumber();
    const tokenBalance = bigTokenBalance.toNumber();

    const ecashDecimals = 2;
    const parsedSatoshiBalance = parseValue(ecashDecimals, satoshiBalance);

    const tokenDecimals = 4;
    const parsedTokenBalance =  parseValue(tokenDecimals, tokenBalance);

    const balances = {
        ecash: parsedSatoshiBalance,
        token: parsedTokenBalance
    };

    return balances;
}