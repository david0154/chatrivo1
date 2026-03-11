const { initCrypto, VirgilCrypto, VirgilAccessTokenSigner } = require('virgil-crypto');
const { JwtGenerator } = require('virgil-sdk');

const app_id = "31bc98d715f647ab93403ca13c770219"
const app_key_id = "0448a8ad8985150088f5f1b9919548bb"
const app_key = "MC4CAQAwBQYDK2VwBCIEIEd/uYu/WvZb5mwZ5jTGHBK0k1ELGdgrA3Whz7bw9ZHi"



async function getJwtGenerator() {
  await initCrypto();
  
  const crypto = new VirgilCrypto();
    return new JwtGenerator({
    appId: app_id,
    apiKeyId: app_key_id,
    apiKey: crypto.importPrivateKey(app_key),
    accessTokenSigner: new VirgilAccessTokenSigner(crypto),
  });
}

 async function generateVirgilJwt(identity) {
  const generator = await getJwtGenerator();
  return generator.generateToken(identity);
}
module.exports = {generateVirgilJwt}
