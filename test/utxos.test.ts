import { expect, describe, it } from 'vitest';
import { buxsTokenId, buxsTestUtxos } from './data/buxs';
import { getBalances } from '../dist/index.es';

describe("Test BUXs UTXOS", () => {
    const utxos = buxsTestUtxos.indexer;
    const expected = buxsTestUtxos.expected;

    const balances = getBalances(utxos, buxsTokenId);

    it("ecash balance", () => {
        expect(balances.ecash.raw).toBe(expected.ecash.raw);
    })

    it("eCash balance", () => {
        expect(balances.ecash.formatted).toBe(expected.ecash.formatted);
    })

    it("raw token balance", () => {
        expect(balances.token.raw).toBe(expected.token.raw);
    })

    it("formatted token balance", () => {
        expect(balances.token.formatted).toBe(expected.token.formatted);
    })
});