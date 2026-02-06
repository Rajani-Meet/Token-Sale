module.exports = async function (callback) {
    try {
        const token = await artifacts.require("D24IT142Token").deployed();
        const txHash = token.transactionHash;
        const tx = await web3.eth.getTransaction(txHash);
        console.log("DEPLOYER_ADDRESS: " + tx.from);
    } catch (e) { console.log(e); }
    callback();
}
