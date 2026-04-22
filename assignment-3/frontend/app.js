// --- Configuration ---
const CONTRACT_ADDRESS = "0xYourDeployedContractAddressHere"; // Update this after deployment
const ABI = [
    "function value() view returns (uint256)",
    "function message() view returns (string)",
    "function setValue(uint256 _value) public",
    "function setMessage(string _msg) public",
    "event ValueUpdated(uint256 newValue)",
    "event MessageUpdated(string newMessage)"
];

let provider;
let signer;
let contract;

// --- Elements ---
const connectBtn = document.getElementById('connectWallet');
const accountArea = document.getElementById('accountArea');
const networkArea = document.getElementById('networkArea');
const displayValue = document.getElementById('displayValue');
const displayMessage = document.getElementById('displayMessage');
const statusArea = document.getElementById('statusArea');
const refreshBtn = document.getElementById('refreshData');

// --- Functions ---
async function init() {
    if (window.ethereum) {
        provider = new ethers.BrowserProvider(window.ethereum);
        
        connectBtn.onclick = connectWallet;
        refreshBtn.onclick = refreshData;
        
        document.getElementById('updateValue').onclick = updateValue;
        document.getElementById('updateMessage').onclick = updateMessage;
        
        // Auto-refresh when account changes
        window.ethereum.on('accountsChanged', () => location.reload());
        window.ethereum.on('chainChanged', () => location.reload());
    } else {
        showStatus("Please install MetaMask!");
    }
}

async function connectWallet() {
    try {
        signer = await provider.getSigner();
        const address = await signer.getAddress();
        const network = await provider.getNetwork();
        
        accountArea.innerHTML = `Account: ${address.slice(0, 6)}...${address.slice(-4)}`;
        networkArea.innerHTML = `Network: ${network.name} (ChainID: ${network.chainId})`;
        
        contract = new ethers.Contract(CONTRACT_ADDRESS, ABI, signer);
        connectBtn.style.display = 'none';
        
        showStatus("Wallet Connected!");
        refreshData();
    } catch (err) {
        console.error(err);
        showStatus("Connection Failed: " + err.message);
    }
}

async function refreshData() {
    if (!contract) return;
    try {
        const v = await contract.value();
        const m = await contract.message();
        displayValue.innerText = v.toString();
        displayMessage.innerText = m;
    } catch (err) {
        console.error(err);
        showStatus("Error reading contract: " + err.message);
    }
}

async function updateValue() {
    const val = document.getElementById('newValue').value;
    if (!contract || !val) return;
    try {
        showStatus("Sending transaction...");
        const tx = await contract.setValue(val);
        await tx.wait();
        showStatus("Value updated successfully!");
        refreshData();
    } catch (err) {
        showStatus("Update failed: " + err.message);
    }
}

async function updateMessage() {
    const msg = document.getElementById('newMessage').value;
    if (!contract || !msg) return;
    try {
        showStatus("Sending transaction...");
        const tx = await contract.setMessage(msg);
        await tx.wait();
        showStatus("Message updated successfully!");
        refreshData();
    } catch (err) {
        showStatus("Update failed: " + err.message);
    }
}

function showStatus(msg) {
    statusArea.innerText = msg;
    setTimeout(() => { statusArea.innerText = ""; }, 5000);
}

init();
