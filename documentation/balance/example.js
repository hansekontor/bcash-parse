const { getBalances } = require('bcash-parse');
// import { getBalances } from 'bcash-parse';


const tokenId = "4075459e0ac841f234bc73fc4fe46fe5490be4ed98bc8ca3f9b898443a5a381a";
const address = "ecash:qqkl3q93pkm4lrctwfh2ua5hzjd2u5jms5k26s23k7";

(async () => {
    // get utxos from a bcash node
    const utxoResponse = await fetch(`https://ecash.badger.cash:8332/coin/address/${address}?slp=true`);
    const indexerUtxos = await utxoResponse.json();

    // calculate balances
    const balances = getBalances(indexerUtxos, tokenId);

    console.log("balances", JSON.stringify(balances));
})();