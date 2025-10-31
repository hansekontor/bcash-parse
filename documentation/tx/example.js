const { parseTx } = require('bcash-parse');
// import { parseTx } from 'bcash-parse';


const tokenId = "4075459e0ac841f234bc73fc4fe46fe5490be4ed98bc8ca3f9b898443a5a381a";
const hash = "4884c3bf5813c2bef4c8bf42f769934ae6d41401e6c61d335ecb111800774076";

(async () => {
    // get tx from a bcash node
    const txResponse = await fetch(`https://ecash.badger.cash:8332/tx/${hash}?slp=true`);
    const indexerTx = await txResponse.json();

    // parse tx
    const parsedTx = parseTx(indexerTx, tokenId);

    console.log("parsed token tx", JSON.stringify(parsedTx));
})();