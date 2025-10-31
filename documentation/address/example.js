const { parseAddressTxs } = require('bcash-parse');
// import { parseAddressTxs } from 'bcash-parse';


const tokenId = "4075459e0ac841f234bc73fc4fe46fe5490be4ed98bc8ca3f9b898443a5a381a";
const address = "ecash:qqkl3q93pkm4lrctwfh2ua5hzjd2u5jms5k26s23k7";

(async () => {
    // get txs by address from a bcash node
    const addressResponse = await fetch(`https://ecash.badger.cash:8332/tx/address/${address}?slp=true`);
    const indexerTxs = await addressResponse.json();

    // parse txs
    const parsedTxs = parseAddressTxs(address, indexerTxs, tokenId);

    console.log("parsed token txs", JSON.stringify(parsedTxs));
})();