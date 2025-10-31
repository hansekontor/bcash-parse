import { expect, describe, it } from 'vitest';
import { parseTx } from '../dist/index.es';

// test data
import { buxsTestTxs, buxsTokenId } from './data/buxs';

describe("Test BUXs GENESIS [0]", () => {
    const buxsTx = buxsTestTxs[0].indexer;
    const expected = buxsTestTxs[0].expected;

    const parsedTx = parseTx(buxsTx, buxsTokenId);

    it("raw tokensBurned", () => {
        expect(parsedTx.tokenOutput.burned.raw).toBe(expected.tokenOutput.burned.raw);
    })

    it("formatted tokensBurned", () => {
        expect(parsedTx.tokenOutput.burned.formatted).toBe(expected.tokenOutput.burned.formatted);
    })

    it("raw tokensMinted", () => {
        expect(parsedTx.tokenOutput.minted.raw).toBe(expected.tokenOutput.minted.raw);
    })

    it("formatted tokensMinted", () => {
        expect(parsedTx.tokenOutput.minted.formatted).toBe(expected.tokenOutput.minted.formatted);
    })

    it("raw tokensSent", () => {
        expect(parsedTx.tokenOutput.sent.raw).toBe(expected.tokenOutput.sent.raw);
    })

    it("formatted tokensSent", () => {
        expect(parsedTx.tokenOutput.sent.formatted).toBe(expected.tokenOutput.sent.formatted);
    })

    it("slp type", () => {
        expect(parsedTx.type).toBe(expected.type);
    })
});    

describe("Test BUXs MINT [1]", () => {
    const buxsTx = buxsTestTxs[1].indexer;
    const expected = buxsTestTxs[1].expected;

    const parsedTx = parseTx(buxsTx, buxsTokenId);

    it("raw tokensBurned", () => {
        expect(parsedTx.tokenOutput.burned.raw).toBe(expected.tokenOutput.burned.raw);
    })

    it("formatted tokensBurned", () => {
        expect(parsedTx.tokenOutput.burned.formatted).toBe(expected.tokenOutput.burned.formatted);
    })

    it("raw tokensMinted", () => {
        expect(parsedTx.tokenOutput.minted.raw).toBe(expected.tokenOutput.minted.raw);
    })

    it("formatted tokensMinted", () => {
        expect(parsedTx.tokenOutput.minted.formatted).toBe(expected.tokenOutput.minted.formatted);
    })

    it("raw tokensSent", () => {
        expect(parsedTx.tokenOutput.sent.raw).toBe(expected.tokenOutput.sent.raw);
    })

    it("formatted tokensSent", () => {
        expect(parsedTx.tokenOutput.sent.formatted).toBe(expected.tokenOutput.sent.formatted);
    })

    it("slp type", () => {
        expect(parsedTx.type).toBe(expected.type);
    })
});    

describe("Test BUXs MINT [2]", () => {
    const buxsTx = buxsTestTxs[2].indexer;
    const expected = buxsTestTxs[2].expected;

    const parsedTx = parseTx(buxsTx, buxsTokenId);

    it("raw tokensBurned", () => {
        expect(parsedTx.tokenOutput.burned.raw).toBe(expected.tokenOutput.burned.raw);
    })

    it("formatted tokensBurned", () => {
        expect(parsedTx.tokenOutput.burned.formatted).toBe(expected.tokenOutput.burned.formatted);
    })

    it("raw tokensMinted", () => {
        expect(parsedTx.tokenOutput.minted.raw).toBe(expected.tokenOutput.minted.raw);
    })

    it("formatted tokensMinted", () => {
        expect(parsedTx.tokenOutput.minted.formatted).toBe(expected.tokenOutput.minted.formatted);
    })

    it("raw tokensSent", () => {
        expect(parsedTx.tokenOutput.sent.raw).toBe(expected.tokenOutput.sent.raw);
    })

    it("formatted tokensSent", () => {
        expect(parsedTx.tokenOutput.sent.formatted).toBe(expected.tokenOutput.sent.formatted);
    })

    it("slp type", () => {
        expect(parsedTx.type).toBe(expected.type);
    })
});    

// describe("Test BUXs SEND+BURN [3]", () => {
//     const buxsTx = buxsTestTxs[3].indexer;
//     const expected = buxsTestTxs[3].expected;

//     const parsedTx = parseTx(buxsTx, buxsTokenId);

//     it("raw tokensBurned", () => {
//         expect(parsedTx.tokenOutput.burned.raw).toBe(expected.tokenOutput.burned.raw);
//     })

//     it("formatted tokensBurned", () => {
//         expect(parsedTx.tokenOutput.burned.formatted).toBe(expected.tokenOutput.burned.formatted);
//     })

//     it("raw tokensMinted", () => {
//         expect(parsedTx.tokenOutput.minted.raw).toBe(expected.tokenOutput.minted.raw);
//     })

//     it("formatted tokensMinted", () => {
//         expect(parsedTx.tokenOutput.minted.formatted).toBe(expected.tokenOutput.minted.formatted);
//     })

//     it("raw tokensSent", () => {
//         expect(parsedTx.tokenOutput.sent.raw).toBe(expected.tokenOutput.sent.raw);
//     })

//     it("formatted tokensSent", () => {
//         expect(parsedTx.tokenOutput.sent.formatted).toBe(expected.tokenOutput.sent.formatted);
//     })

//     it("slp type", () => {
//         expect(parsedTx.type).toBe(expected.type);
//     })
// });    

describe("Test BUXs BURN [4]", () => {
    const buxsTx = buxsTestTxs[4].indexer;
    const expected = buxsTestTxs[4].expected;

    const parsedTx = parseTx(buxsTx, buxsTokenId);

    it("raw tokensBurned", () => {
        expect(parsedTx.tokenOutput.burned.raw).toBe(expected.tokenOutput.burned.raw);
    })

    it("formatted tokensBurned", () => {
        expect(parsedTx.tokenOutput.burned.formatted).toBe(expected.tokenOutput.burned.formatted);
    })

    it("raw tokensMinted", () => {
        expect(parsedTx.tokenOutput.minted.raw).toBe(expected.tokenOutput.minted.raw);
    })

    it("formatted tokensMinted", () => {
        expect(parsedTx.tokenOutput.minted.formatted).toBe(expected.tokenOutput.minted.formatted);
    })

    it("raw tokensSent", () => {
        expect(parsedTx.tokenOutput.sent.raw).toBe(expected.tokenOutput.sent.raw);
    })

    it("formatted tokensSent", () => {
        expect(parsedTx.tokenOutput.sent.formatted).toBe(expected.tokenOutput.sent.formatted);
    })

    it("slp type", () => {
        expect(parsedTx.type).toBe(expected.type);
    })
});    

describe("Test BUXs SEND [5]", () => {
    const buxsTx = buxsTestTxs[5].indexer;
    const expected = buxsTestTxs[5].expected;

    const parsedTx = parseTx(buxsTx, buxsTokenId);

    it("raw tokensBurned", () => {
        expect(parsedTx.tokenOutput.burned.raw).toBe(expected.tokenOutput.burned.raw);
    })

    it("formatted tokensBurned", () => {
        expect(parsedTx.tokenOutput.burned.formatted).toBe(expected.tokenOutput.burned.formatted);
    })

    it("raw tokensMinted", () => {
        expect(parsedTx.tokenOutput.minted.raw).toBe(expected.tokenOutput.minted.raw);
    })

    it("formatted tokensMinted", () => {
        expect(parsedTx.tokenOutput.minted.formatted).toBe(expected.tokenOutput.minted.formatted);
    })

    it("raw tokensSent", () => {
        expect(parsedTx.tokenOutput.sent.raw).toBe(expected.tokenOutput.sent.raw);
    })

    it("formatted tokensSent", () => {
        expect(parsedTx.tokenOutput.sent.formatted).toBe(expected.tokenOutput.sent.formatted);
    })

    it("slp type", () => {
        expect(parsedTx.type).toBe(expected.type);
    })
});    

describe("Test BUXs MINT [6]", () => {
    const buxsTx = buxsTestTxs[6].indexer;
    const expected = buxsTestTxs[6].expected;

    const parsedTx = parseTx(buxsTx, buxsTokenId);

    it("raw tokensBurned", () => {
        expect(parsedTx.tokenOutput.burned.raw).toBe(expected.tokenOutput.burned.raw);
    })

    it("formatted tokensBurned", () => {
        expect(parsedTx.tokenOutput.burned.formatted).toBe(expected.tokenOutput.burned.formatted);
    })

    it("raw tokensMinted", () => {
        expect(parsedTx.tokenOutput.minted.raw).toBe(expected.tokenOutput.minted.raw);
    })

    it("formatted tokensMinted", () => {
        expect(parsedTx.tokenOutput.minted.formatted).toBe(expected.tokenOutput.minted.formatted);
    })

    it("raw tokensSent", () => {
        expect(parsedTx.tokenOutput.sent.raw).toBe(expected.tokenOutput.sent.raw);
    })

    it("formatted tokensSent", () => {
        expect(parsedTx.tokenOutput.sent.formatted).toBe(expected.tokenOutput.sent.formatted);
    })

    it("slp type", () => {
        expect(parsedTx.type).toBe(expected.type);
    })
});  