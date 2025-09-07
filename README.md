# OASIS API Web Client

A modern Flask-based web client for interacting with the OASIS Avatar and NFT Controller APIs.

## Features

- **Modern UI**: Clean, responsive design with gradient backgrounds and smooth animations
- **Avatar Management**: Register, authenticate, and query avatars
- **NFT Operations**: Mint, send, and query NFTs
- **Configurable API URL**: Change the API endpoint dynamically
- **Real-time Responses**: Live API response display with timestamps
- **Error Handling**: Comprehensive error handling and user feedback

## Installation

1. **Install Python Dependencies**:
   ```bash
   pip install -r requirements.txt
   ```

2. **Run the Application**:
   ```bash
   python app.py
   ```

3. **Access the Web Interface**:
   Open your browser and navigate to: `http://localhost:5000`

## Usage

### API Configuration
- The default API URL is set to `https://localhost:5004`
- You can change this in the "API Configuration" section at the top
- The URL is automatically saved in your session

### Avatar Controller Features

#### Authentication
- Enter username and password to authenticate
- Successful authentication stores the token for subsequent requests

#### Registration
- Fill in all required fields (First Name, Last Name, Email, Username, Password)
- Select avatar type (User, Wizard, or System)
- Passwords must match

#### Avatar Queries
- **Get All Avatars**: Retrieve all avatars in the system
- **Get by Username**: Search for a specific avatar by username

### NFT Controller Features

#### NFT Queries
- **Load All NFTs**: Retrieve all NFTs (requires authentication)
- **Load NFT by ID**: Get a specific NFT by its GUID
- **Load NFTs for Avatar**: Get all NFTs owned by a specific avatar

#### Mint NFT
- Enter title, description, and optional image URL
- Set price and number to mint
- Choose off-chain and on-chain providers
- Metadata is automatically stored on-chain

#### Send NFT
- Enter mint wallet address, from/to wallet addresses
- Select provider types for source and destination
- Set transfer amount

## API Endpoints Supported

### Avatar Controller
- `POST /api/avatar/register` - Register new avatar
- `POST /api/avatar/authenticate` - Authenticate user
- `GET /api/avatar/get-all` - Get all avatars
- `GET /api/avatar/get-by-username/{username}` - Get avatar by username

### NFT Controller
- `GET /api/nft/load-all-nfts` - Load all NFTs (requires auth)
- `GET /api/nft/load-nft-by-id/{id}` - Load NFT by ID (requires auth)
- `GET /api/nft/load-all-nfts-for_avatar/{avatarId}` - Load NFTs for avatar (requires auth)
- `POST /api/nft/mint-nft` - Mint new NFT (requires auth)
- `POST /api/nft/send-nft` - Send NFT (requires auth)

## Provider Types

The application supports various provider types:

### Blockchain Providers
- EthereumOASIS
- PolygonOASIS
- SolanaOASIS
- EOSIOOASIS
- TelosOASIS

### Storage Providers
- IPFSOASIS
- PinataOASIS
- LocalFileOASIS

### Database Providers
- MongoDBOASIS
- Neo4jOASIS
- SQLServerDBOASIS

## Security Notes

- The application uses `verify=False` for HTTPS requests to handle self-signed certificates
- Authentication tokens are stored in Flask sessions
- Change the `secret_key` in `app.py` for production use

## Troubleshooting

### Common Issues

1. **Connection Refused**: Ensure the OASIS API is running on the specified URL
2. **SSL Certificate Errors**: The app is configured to ignore SSL verification for localhost
3. **Authentication Failures**: Check username/password and ensure the API is accessible
4. **CORS Issues**: The Flask app handles CORS for local development

### Development

To modify the application:

1. **Add New Endpoints**: Update `app.py` with new routes
2. **Modify UI**: Edit `templates/index.html` and `static/css/style.css`
3. **Add Functionality**: Update `static/js/app.js` with new JavaScript functions

## File Structure

```
├── app.py                 # Main Flask application
├── requirements.txt       # Python dependencies
├── README.md             # This file
├── templates/
│   └── index.html        # Main HTML template
└── static/
    ├── css/
    │   └── style.css     # CSS styling
    └── js/
        └── app.js        # JavaScript functionality
```

## License

This project is provided as-is for development and testing purposes.
