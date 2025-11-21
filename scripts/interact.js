const hre = require("hardhat");
const fs = require('fs');
const path = require('path');

async function main() {
    const network = hre.network.name;
    const filePath = path.join(__dirname, '../deployed-contracts.json');

    const deployed = fs.existsSync(filePath) ? JSON.parse(fs.readFileSync(filePath, 'utf-8')) : {};

    const contractAddress = deployed[network] ? deployed[network].HelloWorld : null;

    if (!contractAddress) {
        console.log("Contract is not yet deployed in this network!");
        return;
    }

    const HelloWorld = await hre.ethers.getContractFactory("HelloWorld");
    const hello = HelloWorld.attach(contractAddress);

    console.log(hello);

    const message = await hello.message();
    console.log(`Current message: ${message}`);
}

main().catch(error => {
    console.error(error)
    process.exitCode = 1
})