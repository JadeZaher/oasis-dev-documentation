// OASIS API Client JavaScript
let currentApiUrl = 'https://localhost:5004';

// Initialize the application
document.addEventListener('DOMContentLoaded', function() {
    loadCurrentUrl();
    updateResponse('Ready to make API calls...');
});

// Utility functions
function showLoading(button) {
    const originalText = button.innerHTML;
    button.innerHTML = '<span class="loading"></span> Loading...';
    button.disabled = true;
    return originalText;
}

function hideLoading(button, originalText) {
    button.innerHTML = originalText;
    button.disabled = false;
}

function updateResponse(message, isError = false) {
    const responseOutput = document.getElementById('responseOutput');
    const timestamp = new Date().toLocaleTimeString();
    const prefix = isError ? '❌ ERROR' : '✅ SUCCESS';
    const logEntry = `[${timestamp}] ${prefix}: ${message}\n\n`;
    
    responseOutput.textContent += logEntry;
    responseOutput.scrollTop = responseOutput.scrollHeight;
}

function clearResponse() {
    document.getElementById('responseOutput').textContent = 'Ready to make API calls...';
}

function showMessage(message, type = 'info') {
    const messageDiv = document.createElement('div');
    messageDiv.className = `message ${type}`;
    messageDiv.textContent = message;
    
    // Insert at the top of the container
    const container = document.querySelector('.container');
    container.insertBefore(messageDiv, container.firstChild);
    
    // Remove after 5 seconds
    setTimeout(() => {
        messageDiv.remove();
    }, 5000);
}

// API URL Management
async function updateApiUrl() {
    const urlInput = document.getElementById('apiUrl');
    const newUrl = urlInput.value.trim();
    
    if (!newUrl) {
        showMessage('Please enter a valid API URL', 'error');
        return;
    }
    
    try {
        const response = await fetch('/api/set-url', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify({ url: newUrl })
        });
        
        const result = await response.json();
        
        if (response.ok) {
            currentApiUrl = newUrl;
            showMessage(result.message, 'success');
            updateResponse(`API URL updated to: ${newUrl}`);
        } else {
            showMessage(result.error || 'Failed to update API URL', 'error');
        }
    } catch (error) {
        showMessage('Error updating API URL: ' + error.message, 'error');
        updateResponse('Error updating API URL: ' + error.message, true);
    }
}

async function loadCurrentUrl() {
    try {
        const response = await fetch('/api/get-current-url');
        const result = await response.json();
        currentApiUrl = result.url;
        document.getElementById('apiUrl').value = currentApiUrl;
        document.getElementById('currentUrl').textContent = `Current: ${currentApiUrl}`;
    } catch (error) {
        console.error('Error loading current URL:', error);
    }
}

// Avatar Controller Functions
async function authenticate() {
    const username = document.getElementById('authUsername').value;
    const password = document.getElementById('authPassword').value;
    
    if (!username || !password) {
        showMessage('Please enter both username and password', 'error');
        return;
    }
    
    const button = event.target;
    const originalText = showLoading(button);
    
    try {
        const response = await fetch('/api/avatar/authenticate', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify({
                username: username,
                password: password
            })
        });
        
        const result = await response.json();
        
        if (response.ok) {
            updateResponse(`Authentication Response: ${JSON.stringify(result, null, 2)}`);
            if (result.data && result.data.result) {
                showMessage('Authentication successful!', 'success');
            } else {
                showMessage('Authentication failed - check credentials', 'error');
            }
        } else {
            showMessage('Authentication request failed', 'error');
            updateResponse(`Authentication Error: ${JSON.stringify(result, null, 2)}`, true);
        }
    } catch (error) {
        showMessage('Error during authentication: ' + error.message, 'error');
        updateResponse('Authentication Error: ' + error.message, true);
    } finally {
        hideLoading(button, originalText);
    }
}

async function register() {
    const firstName = document.getElementById('regFirstName').value;
    const lastName = document.getElementById('regLastName').value;
    const email = document.getElementById('regEmail').value;
    const username = document.getElementById('regUsername').value;
    const password = document.getElementById('regPassword').value;
    const confirmPassword = document.getElementById('regConfirmPassword').value;
    const avatarType = document.getElementById('regAvatarType').value;
    
    if (!firstName || !lastName || !email || !username || !password || !confirmPassword) {
        showMessage('Please fill in all required fields', 'error');
        return;
    }
    
    if (password !== confirmPassword) {
        showMessage('Passwords do not match', 'error');
        return;
    }
    
    const button = event.target;
    const originalText = showLoading(button);
    
    try {
        const response = await fetch('/api/avatar/register', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify({
                firstName: firstName,
                lastName: lastName,
                email: email,
                username: username,
                password: password,
                confirmPassword: confirmPassword,
                avatarType: avatarType,
                acceptTerms: true
            })
        });
        
        const result = await response.json();
        
        if (response.ok) {
            updateResponse(`Registration Response: ${JSON.stringify(result, null, 2)}`);
            if (result.data && result.data.result) {
                showMessage('Registration successful!', 'success');
                // Clear form
                document.getElementById('regFirstName').value = '';
                document.getElementById('regLastName').value = '';
                document.getElementById('regEmail').value = '';
                document.getElementById('regUsername').value = '';
                document.getElementById('regPassword').value = '';
                document.getElementById('regConfirmPassword').value = '';
            } else {
                showMessage('Registration failed', 'error');
            }
        } else {
            showMessage('Registration request failed', 'error');
            updateResponse(`Registration Error: ${JSON.stringify(result, null, 2)}`, true);
        }
    } catch (error) {
        showMessage('Error during registration: ' + error.message, 'error');
        updateResponse('Registration Error: ' + error.message, true);
    } finally {
        hideLoading(button, originalText);
    }
}

async function getAllAvatars() {
    const button = event.target;
    const originalText = showLoading(button);
    
    try {
        const response = await fetch('/api/avatar/get-all');
        const result = await response.json();
        
        if (response.ok) {
            updateResponse(`Get All Avatars Response: ${JSON.stringify(result, null, 2)}`);
            showMessage('Avatars retrieved successfully', 'success');
        } else {
            showMessage('Failed to retrieve avatars', 'error');
            updateResponse(`Get All Avatars Error: ${JSON.stringify(result, null, 2)}`, true);
        }
    } catch (error) {
        showMessage('Error retrieving avatars: ' + error.message, 'error');
        updateResponse('Get All Avatars Error: ' + error.message, true);
    } finally {
        hideLoading(button, originalText);
    }
}

async function getAvatarByUsername() {
    const username = document.getElementById('searchUsername').value;
    
    if (!username) {
        showMessage('Please enter a username to search', 'error');
        return;
    }
    
    const button = event.target;
    const originalText = showLoading(button);
    
    try {
        const response = await fetch(`/api/avatar/get-by-username/${encodeURIComponent(username)}`);
        const result = await response.json();
        
        if (response.ok) {
            updateResponse(`Get Avatar by Username Response: ${JSON.stringify(result, null, 2)}`);
            showMessage(`Avatar search completed for: ${username}`, 'success');
        } else {
            showMessage('Failed to retrieve avatar', 'error');
            updateResponse(`Get Avatar by Username Error: ${JSON.stringify(result, null, 2)}`, true);
        }
    } catch (error) {
        showMessage('Error retrieving avatar: ' + error.message, 'error');
        updateResponse('Get Avatar by Username Error: ' + error.message, true);
    } finally {
        hideLoading(button, originalText);
    }
}

// NFT Controller Functions
async function loadAllNfts() {
    const button = event.target;
    const originalText = showLoading(button);
    
    try {
        const response = await fetch('/api/nft/load-all-nfts');
        const result = await response.json();
        
        if (response.ok) {
            updateResponse(`Load All NFTs Response: ${JSON.stringify(result, null, 2)}`);
            showMessage('NFTs retrieved successfully', 'success');
        } else {
            showMessage('Failed to retrieve NFTs', 'error');
            updateResponse(`Load All NFTs Error: ${JSON.stringify(result, null, 2)}`, true);
        }
    } catch (error) {
        showMessage('Error retrieving NFTs: ' + error.message, 'error');
        updateResponse('Load All NFTs Error: ' + error.message, true);
    } finally {
        hideLoading(button, originalText);
    }
}

async function loadNftById() {
    const nftId = document.getElementById('nftId').value;
    
    if (!nftId) {
        showMessage('Please enter an NFT ID', 'error');
        return;
    }
    
    const button = event.target;
    const originalText = showLoading(button);
    
    try {
        const response = await fetch(`/api/nft/load-nft-by-id/${encodeURIComponent(nftId)}`);
        const result = await response.json();
        
        if (response.ok) {
            updateResponse(`Load NFT by ID Response: ${JSON.stringify(result, null, 2)}`);
            showMessage(`NFT search completed for ID: ${nftId}`, 'success');
        } else {
            showMessage('Failed to retrieve NFT', 'error');
            updateResponse(`Load NFT by ID Error: ${JSON.stringify(result, null, 2)}`, true);
        }
    } catch (error) {
        showMessage('Error retrieving NFT: ' + error.message, 'error');
        updateResponse('Load NFT by ID Error: ' + error.message, true);
    } finally {
        hideLoading(button, originalText);
    }
}

async function loadNftsForAvatar() {
    const avatarId = document.getElementById('avatarId').value;
    
    if (!avatarId) {
        showMessage('Please enter an Avatar ID', 'error');
        return;
    }
    
    const button = event.target;
    const originalText = showLoading(button);
    
    try {
        const response = await fetch(`/api/nft/load-all-nfts-for_avatar/${encodeURIComponent(avatarId)}`);
        const result = await response.json();
        
        if (response.ok) {
            updateResponse(`Load NFTs for Avatar Response: ${JSON.stringify(result, null, 2)}`);
            showMessage(`NFTs retrieved for Avatar ID: ${avatarId}`, 'success');
        } else {
            showMessage('Failed to retrieve NFTs for avatar', 'error');
            updateResponse(`Load NFTs for Avatar Error: ${JSON.stringify(result, null, 2)}`, true);
        }
    } catch (error) {
        showMessage('Error retrieving NFTs for avatar: ' + error.message, 'error');
        updateResponse('Load NFTs for Avatar Error: ' + error.message, true);
    } finally {
        hideLoading(button, originalText);
    }
}

async function mintNft() {
    const title = document.getElementById('mintTitle').value;
    const description = document.getElementById('mintDescription').value;
    const imageUrl = document.getElementById('mintImageUrl').value;
    const price = document.getElementById('mintPrice').value;
    const numberToMint = document.getElementById('mintNumber').value;
    const offChainProvider = document.getElementById('mintOffChainProvider').value;
    const onChainProvider = document.getElementById('mintOnChainProvider').value;
    
    if (!title || !description) {
        showMessage('Please enter title and description', 'error');
        return;
    }
    
    const button = event.target;
    const originalText = showLoading(button);
    
    try {
        const response = await fetch('/api/nft/mint-nft', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify({
                title: title,
                description: description,
                imageUrl: imageUrl || null,
                price: parseFloat(price) || 0,
                numberToMint: parseInt(numberToMint) || 1,
                storeNFTMetaDataOnChain: true,
                offChainProvider: offChainProvider,
                onChainProvider: onChainProvider,
                metaData: {}
            })
        });
        
        const result = await response.json();
        
        if (response.ok) {
            updateResponse(`Mint NFT Response: ${JSON.stringify(result, null, 2)}`);
            if (result.data && result.data.result) {
                showMessage('NFT minted successfully!', 'success');
                // Clear form
                document.getElementById('mintTitle').value = '';
                document.getElementById('mintDescription').value = '';
                document.getElementById('mintImageUrl').value = '';
                document.getElementById('mintPrice').value = '';
                document.getElementById('mintNumber').value = '1';
            } else {
                showMessage('NFT minting failed', 'error');
            }
        } else {
            showMessage('NFT minting request failed', 'error');
            updateResponse(`Mint NFT Error: ${JSON.stringify(result, null, 2)}`, true);
        }
    } catch (error) {
        showMessage('Error minting NFT: ' + error.message, 'error');
        updateResponse('Mint NFT Error: ' + error.message, true);
    } finally {
        hideLoading(button, originalText);
    }
}

async function sendNft() {
    const mintWalletAddress = document.getElementById('sendMintWallet').value;
    const fromWalletAddress = document.getElementById('sendFromWallet').value;
    const toWalletAddress = document.getElementById('sendToWallet').value;
    const fromProvider = document.getElementById('sendFromProvider').value;
    const toProvider = document.getElementById('sendToProvider').value;
    const amount = document.getElementById('sendAmount').value;
    
    if (!mintWalletAddress || !fromWalletAddress || !toWalletAddress) {
        showMessage('Please enter all wallet addresses', 'error');
        return;
    }
    
    const button = event.target;
    const originalText = showLoading(button);
    
    try {
        const response = await fetch('/api/nft/send-nft', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify({
                mintWalletAddress: mintWalletAddress,
                fromWalletAddress: fromWalletAddress,
                toWalletAddress: toWalletAddress,
                fromProviderType: fromProvider,
                toProviderType: toProvider,
                amount: parseFloat(amount) || 0,
                memoText: 'Sent via OASIS API Client'
            })
        });
        
        const result = await response.json();
        
        if (response.ok) {
            updateResponse(`Send NFT Response: ${JSON.stringify(result, null, 2)}`);
            if (result.data && result.data.result) {
                showMessage('NFT sent successfully!', 'success');
                // Clear form
                document.getElementById('sendMintWallet').value = '';
                document.getElementById('sendFromWallet').value = '';
                document.getElementById('sendToWallet').value = '';
                document.getElementById('sendAmount').value = '';
            } else {
                showMessage('NFT sending failed', 'error');
            }
        } else {
            showMessage('NFT sending request failed', 'error');
            updateResponse(`Send NFT Error: ${JSON.stringify(result, null, 2)}`, true);
        }
    } catch (error) {
        showMessage('Error sending NFT: ' + error.message, 'error');
        updateResponse('Send NFT Error: ' + error.message, true);
    } finally {
        hideLoading(button, originalText);
    }
}

// Auto-save API URL when typing
document.getElementById('apiUrl').addEventListener('input', function() {
    const currentUrlSpan = document.getElementById('currentUrl');
    currentUrlSpan.textContent = `Current: ${this.value || 'https://localhost:5004'}`;
});

// Enter key support for forms
document.addEventListener('keypress', function(e) {
    if (e.key === 'Enter') {
        const target = e.target;
        if (target.id === 'apiUrl') {
            updateApiUrl();
        } else if (target.id === 'authUsername' || target.id === 'authPassword') {
            authenticate();
        } else if (target.id === 'searchUsername') {
            getAvatarByUsername();
        } else if (target.id === 'nftId') {
            loadNftById();
        } else if (target.id === 'avatarId') {
            loadNftsForAvatar();
        }
    }
});
