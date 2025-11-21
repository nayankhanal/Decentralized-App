const hre = require("hardhat");
const fs = require('fs');
const path = require('path');

async function main() {
    // const chain = await hre.ethers.provider.getNetwork();
    const network = hre.network.name;
    const filePath = path.join(__dirname, '../deployed-contracts.json');

    const deployed = fs.existsSync(filePath) ? JSON.parse(fs.readFileSync(filePath, 'utf-8')) : {};

    // if already deployed then no need to deploy again
    if (deployed[network] && deployed[network].HelloWorld) {
        console.log("Hello world already deployed at: ", deployed[network].HelloWorld);
        return;
    }

    // deploying the contract to the network
    const HelloWorld = await hre.ethers.getContractFactory("HelloWorld");
    const hello = await HelloWorld.deploy()
    await hello.waitForDeployment();

    // getting the address of the contract
    const address = await hello.getAddress();
    console.log("HelloWorld deployed to:", address)

    deployed[network] = deployed[network] || {};
    deployed[network].HelloWorld = address;
    fs.writeFileSync(filePath, JSON.stringify(deployed, null, 1));
}

main().catch((error) => {
    console.error(error)
    process.exitCode = 1;
})