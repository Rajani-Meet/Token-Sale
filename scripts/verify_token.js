const D24IT142Token = artifacts.require("D24IT142Token");

module.exports = async function (callback) {
    try {
        const token = await D24IT142Token.deployed();
        const name = await token.name();
        const symbol = await token.symbol();
        const supply = await token.totalSupply();

        console.log("--- Token Verification ---");
        console.log("Name:   ", name);
        console.log("Symbol: ", symbol);
        console.log("Supply: ", supply.toNumber());
        console.log("Address:", token.address);
        console.log("--------------------------");

        if (name === "D24IT142") {
            console.log("CONFIRMATION: Token 'D24IT142' is successfully created!");
        } else {
            console.log("ERROR: Token name mismatch!");
        }

        if (symbol === "MR") {
            console.log("CONFIRMATION: Token symbol 'MR' is correct!");
        } else {
            console.log("ERROR: Token symbol mismatch!");
        }
    } catch (error) {
        console.error("Verification failed:", error);
    }
    callback();
}
