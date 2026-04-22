const axios = require('axios');
const FormData = require('form-data');
const fs = require('fs');
require('dotenv').config({ path: '../.env' }); // Look for .env in root

// --- Pinata Credentials ---
const PINATA_API_KEY = process.env.PINATA_API_KEY;
const PINATA_SECRET_API_KEY = process.env.PINATA_SECRET_API_KEY;

/**
 * Uploads a file to Pinata IPFS
 * @param {string} filePath Path to the file to upload
 */
async function uploadToIPFS(filePath) {
    if (!fs.existsSync(filePath)) {
        console.error("Error: File not found at", filePath);
        return;
    }

    if (!PINATA_API_KEY || !PINATA_SECRET_API_KEY) {
        console.error("Error: Pinata API Key or Secret not found in .env");
        return;
    }

    const url = `https://api.pinata.cloud/pinning/pinFileToIPFS`;

    let data = new FormData();
    data.append('file', fs.createReadStream(filePath));

    const metadata = JSON.stringify({
        name: 'BlockchainAssignmentFile',
        keyvalues: {
            assignment: '4',
            topic: 'IPFS Integration'
        }
    });
    data.append('pinataMetadata', metadata);

    const options = JSON.stringify({
        cidVersion: 0,
    });
    data.append('pinataOptions', options);

    try {
        console.log("Uploading file to IPFS...");
        const response = await axios.post(url, data, {
            maxBodyLength: 'Infinity',
            headers: {
                'Content-Type': `multipart/form-data; boundary=${data._boundary}`,
                'pinata_api_key': PINATA_API_KEY,
                'pinata_secret_api_key': PINATA_SECRET_API_KEY
            }
        });
        
        console.log("Upload Success!");
        console.log("CID (Hash):", response.data.IpfsHash);
        console.log("View on Gateway:", `https://gateway.pinata.cloud/ipfs/${response.data.IpfsHash}`);
    } catch (error) {
        console.error("Upload failed:", error.response ? error.response.data : error.message);
    }
}

// Example usage: Upload a text file
// Create test file first if it doesn't exist
const testFile = './test-ipfs.txt';
if (!fs.existsSync(testFile)) {
    fs.writeFileSync(testFile, 'Hello from the Blockchain Lab! This file is now decentralized on IPFS.');
}

uploadToIPFS(testFile);
