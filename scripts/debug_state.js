const D24IT142Token = artifacts.require("./D24IT142Token.sol");
const D24IT142TokenSale = artifacts.require("./D24IT142TokenSale.sol");

module.exports = async function (callback) {
    try {
        const token = await D24IT142Token.deployed();
        const sale = await D24IT142TokenSale.deployed();
        const accounts = await web3.eth.getAccounts();

        console.log("--- Debug Info ---");
        console.log("Token Address:", token.address);
        console.log("Sale Address: ", sale.address);

        // Check Sale Contract Token Balance
        const saleBalance = await token.balanceOf(sale.address);
        console.log("Sale Contract MR Balance:", saleBalance.toString());

        // Check Admin Token Balance
        const adminBalance = await token.balanceOf(accounts[0]);
        console.log("Admin (Account[0]) MR Balance:", adminBalance.toString());

        // Check Token Name/Symbol
        const name = await token.name();
        const symbol = await token.symbol();
        console.log("Token Info:", name, `(${symbol})`);

        callback();
    } catch (error) {
        console.error("Error:", error);
        callback(error);
    }
};
