# Assignment 4: IPFS Integration

## Objective
To demonstrate the use of IPFS (InterPlanetary File System) for decentralized file storage.

## What is IPFS?
IPFS is a distributed system for storing and accessing files, websites, applications, and data. Unlike HTTP, which is location-addressed (where the file is), IPFS is content-addressed (what the file is). 

## Content Identifier (CID)
Every file uploaded to IPFS receives a unique hash called a CID. If the content changes, the CID changes. This ensures data integrity.

## Implementation Details
This assignment uses the **Pinata API** to interact with the IPFS network.

### Script: `ipfs.js`
The Node.js script:
1. Reads a local file (e.g., `test-ipfs.txt`).
2. Configures headers with Pinata API keys.
3. Uploads the file via a POST request.
4. Returns the CID and a gateway link.

## How to Run

### 1. Configure Pinata
Sign up at [Pinata.cloud](https://pinata.cloud/) and generate an API Key and Secret.

### 2. Update `.env`
Add your keys to the root `.env` file:
```env
PINATA_API_KEY=your_key
PINATA_SECRET_API_KEY=your_secret
```

### 3. Install Dependencies
Ensure you have the required packages:
```bash
npm install axios form-data dotenv
```

### 4. Run Script
```bash
node assignment-4/ipfs.js
```

## Screenshots Required
- [ ] Terminal showing "Upload Success!" and the CID.
- [ ] Browser showing the file content via the gateway link (`https://gateway.pinata.cloud/ipfs/CID`).

---
*Developed for Blockchain Lab.*
