module.exports = async function (callback) {
    try {
        const accounts = await web3.eth.getAccounts();
        console.log("ADMIN_ADDRESS:" + accounts[0]);
        const token = await artifacts.require("D24IT142Token").deployed();
        console.log("TOKEN_ADDRESS:" + token.address);
        const sale = await artifacts.require("D24IT142TokenSale").deployed();
        console.log("SALE_ADDRESS:" + sale.address);
    } catch (error) {
        console.log(error);
    }
    callback();
}
