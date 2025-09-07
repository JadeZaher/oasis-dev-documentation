# NFT Controller API Documentation

## Overview
The NFT Controller provides endpoints for managing Non-Fungible Tokens (NFTs) and GeoSpatial NFTs within the OASIS platform. All endpoints require authorization unless otherwise specified.

## Base URL
```
/api/nft
```

## Authentication
- Most endpoints require `[Authorize]` attribute
- Some endpoints require `[Authorize(AvatarType.Wizard)]` for admin access
- All endpoints inherit from `OASISControllerBase`

---

## Endpoints

### 1. Load NFT by ID

#### GET `/load-nft-by-id/{id}`
Loads an NFT by its unique identifier.

**Parameters:**
- `id` (Guid) - The unique identifier of the NFT

**Response:** `OASISResult<IOASISNFT>`

#### GET `/load-nft-by-id/{id}/{providerType}/{setGlobally}`
Loads an NFT by ID with specific provider configuration.

**Parameters:**
- `id` (Guid) - The unique identifier of the NFT
- `providerType` (ProviderType) - The provider type to use
- `setGlobally` (bool) - Whether to set the provider globally (default: false)

**Response:** `OASISResult<IOASISNFT>`

---

### 2. Load NFT by Hash

#### GET `/load-nft-by-hash/{hash}`
Loads an NFT by its hash value.

**Parameters:**
- `hash` (string) - The hash value of the NFT

**Response:** `OASISResult<IOASISNFT>`

#### GET `/load-nft-by-hash/{hash}/{providerType}/{setGlobally}`
Loads an NFT by hash with specific provider configuration.

**Parameters:**
- `hash` (string) - The hash value of the NFT
- `providerType` (ProviderType) - The provider type to use
- `setGlobally` (bool) - Whether to set the provider globally (default: false)

**Response:** `OASISResult<IOASISNFT>`

---

### 3. Load All NFTs for Avatar

#### GET `/load-all-nfts-for_avatar/{avatarId}`
Loads all NFTs associated with a specific avatar.

**Parameters:**
- `avatarId` (Guid) - The unique identifier of the avatar

**Response:** `OASISResult<IEnumerable<IOASISNFT>>`

#### GET `/load-all-nfts-for_avatar/{avatarId}/{providerType}/{setGlobally}`
Loads all NFTs for an avatar with specific provider configuration.

**Parameters:**
- `avatarId` (Guid) - The unique identifier of the avatar
- `providerType` (ProviderType) - The provider type to use
- `setGlobally` (bool) - Whether to set the provider globally (default: false)

**Response:** `OASISResult<IEnumerable<IOASISNFT>>`

---

### 4. Load All NFTs for Mint Wallet Address

#### GET `/load-all-nfts-for-mint-wallet-address/{mintWalletAddress}`
Loads all NFTs associated with a specific mint wallet address.

**Parameters:**
- `mintWalletAddress` (string) - The wallet address used for minting

**Response:** `OASISResult<IEnumerable<IOASISNFT>>`

#### GET `/load-all-nfts-for-mint-wallet-address/{mintWalletAddress}/{providerType}/{setGlobally}`
Loads all NFTs for a mint wallet address with specific provider configuration.

**Parameters:**
- `mintWalletAddress` (string) - The wallet address used for minting
- `providerType` (ProviderType) - The provider type to use
- `setGlobally` (bool) - Whether to set the provider globally (default: false)

**Response:** `OASISResult<IEnumerable<IOASISNFT>>`

---

### 5. Load All GeoSpatial NFTs for Avatar

#### GET `/load-all-geo-nfts-for-avatar/{avatarId}`
Loads all GeoSpatial NFTs associated with a specific avatar.

**Parameters:**
- `avatarId` (Guid) - The unique identifier of the avatar

**Response:** `OASISResult<IEnumerable<IOASISGeoSpatialNFT>>`

#### GET `/load-all-geo-nfts-for-avatar/{avatarId}/{providerType}/{setGlobally}`
Loads all GeoSpatial NFTs for an avatar with specific provider configuration.

**Parameters:**
- `avatarId` (Guid) - The unique identifier of the avatar
- `providerType` (ProviderType) - The provider type to use
- `setGlobally` (bool) - Whether to set the provider globally (default: false)

**Response:** `OASISResult<IEnumerable<IOASISGeoSpatialNFT>>`

---

### 6. Load All GeoSpatial NFTs for Mint Wallet Address

#### GET `/load-all-geo-nfts-for-mint-wallet-address/{mintWalletAddress}`
Loads all GeoSpatial NFTs associated with a specific mint wallet address.

**Parameters:**
- `mintWalletAddress` (string) - The wallet address used for minting

**Response:** `OASISResult<IEnumerable<IOASISGeoSpatialNFT>>`

#### GET `/load-all-geo-nfts-for-mint-wallet-address/{mintWalletAddress}/{providerType}/{setGlobally}`
Loads all GeoSpatial NFTs for a mint wallet address with specific provider configuration.

**Parameters:**
- `mintWalletAddress` (string) - The wallet address used for minting
- `providerType` (ProviderType) - The provider type to use
- `setGlobally` (bool) - Whether to set the provider globally (default: false)

**Response:** `OASISResult<IEnumerable<IOASISGeoSpatialNFT>>`

---

### 7. Load All NFTs (Admin Only)

#### GET `/load-all-nfts`
Loads all NFTs in the system. Requires Wizard authorization.

**Authorization:** `[Authorize(AvatarType.Wizard)]`

**Response:** `OASISResult<IEnumerable<IOASISNFT>>`

#### GET `/load-all-nfts/{providerType}/{setGlobally}`
Loads all NFTs with specific provider configuration. Requires Wizard authorization.

**Authorization:** `[Authorize(AvatarType.Wizard)]`

**Parameters:**
- `providerType` (ProviderType) - The provider type to use
- `setGlobally` (bool) - Whether to set the provider globally (default: false)

**Response:** `OASISResult<IEnumerable<IOASISNFT>>`

---

### 8. Load All GeoSpatial NFTs (Admin Only)

#### GET `/load-all-geo-nfts`
Loads all GeoSpatial NFTs in the system. Requires Wizard authorization.

**Authorization:** `[Authorize(AvatarType.Wizard)]`

**Response:** `OASISResult<IEnumerable<IOASISGeoSpatialNFT>>`

#### GET `/load-all-geo-nfts/{providerType}/{setGlobally}`
Loads all GeoSpatial NFTs with specific provider configuration. Requires Wizard authorization.

**Authorization:** `[Authorize(AvatarType.Wizard)]`

**Parameters:**
- `providerType` (ProviderType) - The provider type to use
- `setGlobally` (bool) - Whether to set the provider globally (default: false)

**Response:** `OASISResult<IEnumerable<IOASISGeoSpatialNFT>>`

---

### 9. Send NFT

#### POST `/send-nft`
Sends an NFT from one wallet to another.

**Request Body:** `NFTWalletTransactionRequest`

```json
{
  "mintWalletAddress": "string",
  "fromWalletAddress": "string",
  "toWalletAddress": "string",
  "fromProviderType": "string",
  "toProviderType": "string",
  "amount": 0.0,
  "memoText": "string"
}
```

**Response:** `OASISResult<INFTTransactionRespone>`

---

### 10. Mint NFT

#### POST `/mint-nft`
Mints a new NFT.

**Request Body:** `MintNFTTransactionRequest`

```json
{
  "title": "string",
  "description": "string",
  "image": "byte[]",
  "imageUrl": "string",
  "thumbnail": "byte[]",
  "thumbnailUrl": "string",
  "price": 0.0,
  "discount": 0.0,
  "memoText": "string",
  "numberToMint": 0,
  "storeNFTMetaDataOnChain": true,
  "metaData": {
    "additionalProp1": "object",
    "additionalProp2": "object",
    "additionalProp3": "object"
  },
  "offChainProvider": "string",
  "onChainProvider": "string"
}
```

**Response:** `OASISResult<INFTTransactionRespone>`

---

### 11. Place GeoSpatial NFT

#### POST `/place-geo-nft`
Places an existing NFT at a specific geographical location.

**Request Body:** `PlaceGeoSpatialNFTRequest`

```json
{
  "originalOASISNFTId": "00000000-0000-0000-0000-000000000000",
  "originalOASISNFTOffChainProviderType": "string",
  "lat": 0,
  "long": 0,
  "allowOtherPlayersToAlsoCollect": true,
  "permSpawn": true,
  "globalSpawnQuantity": 0,
  "playerSpawnQuantity": 0,
  "providerType": "string"
}
```

**Response:** `OASISResult<IOASISGeoSpatialNFT>`

---

### 12. Mint and Place GeoSpatial NFT

#### POST `/mint-and-place-geo-nft`
Mints a new NFT and places it at a specific geographical location in one operation.

**Request Body:** `MintAndPlaceGeoSpatialNFTRequest`

```json
{
  "title": "string",
  "description": "string",
  "image": "byte[]",
  "imageUrl": "string",
  "thumbnail": "byte[]",
  "thumbnailUrl": "string",
  "price": 0.0,
  "discount": 0.0,
  "memoText": "string",
  "numberToMint": 0,
  "storeNFTMetaDataOnChain": true,
  "metaData": {
    "additionalProp1": "object",
    "additionalProp2": "object",
    "additionalProp3": "object"
  },
  "offChainProvider": "string",
  "onChainProvider": "string",
  "lat": 0,
  "long": 0,
  "allowOtherPlayersToAlsoCollect": true,
  "permSpawn": true,
  "globalSpawnQuantity": 0,
  "playerSpawnQuantity": 0
}
```

**Response:** `OASISResult<IOASISGeoSpatialNFT>`

---

### 13. Get NFT Provider from Provider Type

#### GET `/get-nft-provider-from-provider-type/{providerType}`
Gets the NFT provider instance for a specific provider type.

**Parameters:**
- `providerType` (ProviderType) - The provider type to get the provider for

**Response:** `OASISResult<IOASISNFTProvider>`

---

## Enum Types

### ProviderType
The ProviderType enum defines all available storage and blockchain providers in the OASIS system:

```csharp
public enum ProviderType
{
    None,
    All,
    Default,
    // Blockchain Providers
    SolanaOASIS,
    ArbitrumOASIS,
    EthereumOASIS,
    PolygonOASIS,
    EOSIOOASIS,
    TelosOASIS,
    SEEDSOASIS,
    LoomOASIS,
    TONOASIS,
    StellarOASIS,
    BlockStackOASIS,
    HashgraphOASIS,
    ElrondOASIS,
    TRONOASIS,
    CosmosBlockChainOASIS,
    RootstockOASIS,
    ChainLinkOASIS,
    // IPFS Providers
    IPFSOASIS,
    PinataOASIS,
    // Holochain
    HoloOASIS,
    // Database Providers
    MongoDBOASIS,
    Neo4jOASIS,
    SQLLiteDBOASIS,
    SQLServerDBOASIS,
    OracleDBOASIS,
    // Cloud Providers
    GoogleCloudOASIS,
    AzureStorageOASIS,
    AzureCosmosDBOASIS,
    AWSOASIS,
    // Other Providers
    UrbitOASIS,
    ThreeFoldOASIS,
    PLANOASIS,
    HoloWebOASIS,
    SOLIDOASIS,
    ActivityPubOASIS,
    ScuttlebuttOASIS,
    LocalFileOASIS
}
```

### AvatarType
The AvatarType enum defines the different types of avatars in the system:

```csharp
public enum AvatarType
{
    Wizard,  // Admin/System Administrator
    User,    // Regular User
    System   // System Avatar
}
```

---

## Request Model Details

### NFTWalletTransactionRequest
Used for sending NFTs between wallets.

| Property | Type | Description |
|----------|------|-------------|
| `mintWalletAddress` | string | The wallet address that minted the NFT |
| `fromWalletAddress` | string | The source wallet address |
| `toWalletAddress` | string | The destination wallet address |
| `fromProviderType` | string | The provider type for the source (must be valid ProviderType) |
| `toProviderType` | string | The provider type for the destination (must be valid ProviderType) |
| `amount` | decimal | The amount to transfer |
| `memoText` | string | Optional memo text for the transaction |

### MintNFTTransactionRequest
Used for minting new NFTs.

| Property | Type | Description |
|----------|------|-------------|
| `title` | string | The title of the NFT |
| `description` | string | Description of the NFT |
| `image` | byte[] | Image data as byte array |
| `imageUrl` | string | URL to the image |
| `thumbnail` | byte[] | Thumbnail data as byte array |
| `thumbnailUrl` | string | URL to the thumbnail |
| `price` | decimal | Price of the NFT |
| `discount` | decimal | Discount amount |
| `memoText` | string | Optional memo text |
| `numberToMint` | int | Number of NFTs to mint |
| `storeNFTMetaDataOnChain` | bool | Whether to store metadata on-chain |
| `metaData` | Dictionary<string, object> | Additional metadata |
| `offChainProvider` | string | Off-chain storage provider (must be valid ProviderType) |
| `onChainProvider` | string | On-chain provider (must be valid ProviderType) |

### PlaceGeoSpatialNFTRequest
Used for placing existing NFTs at geographical locations.

| Property | Type | Description |
|----------|------|-------------|
| `originalOASISNFTId` | Guid | The ID of the original OASIS NFT |
| `originalOASISNFTOffChainProviderType` | string | Provider type for the original NFT (must be valid ProviderType) |
| `lat` | long | Latitude coordinate |
| `long` | long | Longitude coordinate |
| `allowOtherPlayersToAlsoCollect` | bool | Whether other players can collect this NFT |
| `permSpawn` | bool | Whether this is a permanent spawn |
| `globalSpawnQuantity` | int | Global spawn quantity limit |
| `playerSpawnQuantity` | int | Per-player spawn quantity limit |
| `providerType` | string | Provider type for storage (must be valid ProviderType) |

### MintAndPlaceGeoSpatialNFTRequest
Used for minting and placing NFTs at geographical locations in one operation.

| Property | Type | Description |
|----------|------|-------------|
| `title` | string | The title of the NFT |
| `description` | string | Description of the NFT |
| `image` | byte[] | Image data as byte array |
| `imageUrl` | string | URL to the image |
| `thumbnail` | byte[] | Thumbnail data as byte array |
| `thumbnailUrl` | string | URL to the thumbnail |
| `price` | decimal | Price of the NFT |
| `discount` | decimal | Discount amount |
| `memoText` | string | Optional memo text |
| `numberToMint` | int | Number of NFTs to mint |
| `storeNFTMetaDataOnChain` | bool | Whether to store metadata on-chain |
| `metaData` | Dictionary<string, object> | Additional metadata |
| `offChainProvider` | string | Off-chain storage provider (must be valid ProviderType) |
| `onChainProvider` | string | On-chain provider (must be valid ProviderType) |
| `lat` | long | Latitude coordinate |
| `long` | long | Longitude coordinate |
| `allowOtherPlayersToAlsoCollect` | bool | Whether other players can collect this NFT |
| `permSpawn` | bool | Whether this is a permanent spawn |
| `globalSpawnQuantity` | int | Global spawn quantity limit |
| `playerSpawnQuantity` | int | Per-player spawn quantity limit |

---

## Notes

- All endpoints that accept `ProviderType` as a string parameter will validate that the provided string is a valid enum value
- Invalid provider types will return an error message listing all valid provider types
- The `AvatarId` is automatically set from the authenticated user context for minting operations
- GeoSpatial NFTs combine traditional NFT functionality with geographical positioning
- Admin-only endpoints require `AvatarType.Wizard` authorization
- All endpoints return `OASISResult<T>` which includes success/error status and messages
