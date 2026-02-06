const D24IT142Token = artifacts.require("D24IT142Token");
const D24IT142TokenSale = artifacts.require("D24IT142TokenSale");

module.exports = async function (callback) {
    try {
        const accounts = await web3.eth.getAccounts();
        const admin = accounts[0];

        const token = await D24IT142Token.deployed();
        const sale = await D24IT142TokenSale.deployed();

        console.log("----------------------------------------------------");
        console.log("BLOCKCHAIN NETWORK DETAILS");
        console.log("----------------------------------------------------");
        console.log(`Admin / Deployer Address: ${admin}`);
        console.log(`(This is likely the 'mined address' you are looking for, holding the initial supply)`);
        console.log("");
        console.log(`Token Contract Address (MR): ${token.address}`);
        console.log(`Token Sale Contract Address:    ${sale.address}`);
        console.log("----------------------------------------------------");
        console.log("CURRENT TOKEN DISTRIBUTION");

        const adminBalance = await token.balanceOf(admin);
        const saleBalance = await token.balanceOf(sale.address);

        console.log(`Admin Wallet Balance:      ${adminBalance.toString()} MR`);
        console.log(`Token Sale Contract Pool:  ${saleBalance.toString()} MR`);
        console.log("----------------------------------------------------");

    } catch (error) {
        console.log(error);
    }
    callback();
}
