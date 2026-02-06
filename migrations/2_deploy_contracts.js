var D24IT142Token = artifacts.require("./D24IT142Token");
var D24IT142TokenSale = artifacts.require("./D24IT142TokenSale");

module.exports = function (deployer, network, accounts) {
  deployer.deploy(D24IT142Token, 1000000).then(function () {
    // Token price is 0.001 Ether
    var tokenPrice = 1000000000000000;
    return deployer.deploy(D24IT142TokenSale, D24IT142Token.address, tokenPrice);
  }).then(function () {
    var tokensAvailable = 750000;
    return D24IT142Token.deployed().then(function (instance) {
      return instance.transfer(D24IT142TokenSale.address, tokensAvailable, { from: accounts[0] });
    });
  });
};
