# TelosController API Documentation

## Overview
The TelosController provides endpoints for managing Telos blockchain integration within the OASIS API. It handles Telos account operations, balance queries, and avatar linking functionality.

**Base Route:** `/api/telos`

## Endpoints

### 1. Get Telos Account Names for Avatar
**Endpoint:** `GET /api/telos/get-telos-account-names-for-avatar`

**Description:** Retrieves all Telos account names associated with a specific avatar.

**Authorization:** Required

**Query Parameters:**
- `avatarId` (Guid) - The unique identifier of the avatar

**Response:** `OASISResult<List<string>>`

---

### 2. Get Telos Account Private Key for Avatar
**Endpoint:** `GET /api/telos/get-telos-accoun-private-key-for-avatar`

**Description:** Retrieves the private key for the Telos account associated with a specific avatar.

**Authorization:** Required

**Query Parameters:**
- `avatarId` (Guid) - The unique identifier of the avatar

**Response:** `OASISResult<string>`

---

### 3. Get Telos Account
**Endpoint:** `GET /api/telos/get-telos-account`

**Description:** Retrieves detailed account information for a specific Telos account.

**Authorization:** Required

**Query Parameters:**
- `telosAccountName` (string) - The name of the Telos account

**Response:** `OASISResult<GetAccountResponseDto>`

---

### 4. Get Telos Account for Avatar
**Endpoint:** `GET /api/telos/get-telos-account-for-avatar`

**Description:** Retrieves the Telos account information associated with a specific avatar.

**Authorization:** Required

**Query Parameters:**
- `avatarId` (Guid) - The unique identifier of the avatar

**Response:** `OASISResult<GetAccountResponseDto>`

---

### 5. Get Avatar ID for Telos Account Name
**Endpoint:** `GET /api/telos/get-avatar-id-for-telos-account-name`

**Description:** Retrieves the avatar ID associated with a specific Telos account name.

**Authorization:** Required

**Query Parameters:**
- `telosAccountName` (string) - The name of the Telos account

**Response:** `OASISResult<string>`

---

### 6. Get Avatar for Telos Account Name
**Endpoint:** `GET /api/telos/get-avatar-for-telos-account-name`

**Description:** Retrieves the complete avatar information associated with a specific Telos account name.

**Authorization:** Required

**Query Parameters:**
- `telosAccountName` (string) - The name of the Telos account

**Response:** `OASISResult<IAvatar>`

---

### 7. Get Balance for Telos Account
**Endpoint:** `GET /api/telos/get-balance-for-telos-account`

**Description:** Retrieves the token balance for a specific Telos account.

**Authorization:** Required

**Query Parameters:**
- `telosAccountName` (string) - The name of the Telos account
- `code` (string) - The contract code for the token
- `symbol` (string) - The symbol of the token

**Response:** `OASISResult<string>`

---

### 8. Get Balance for Avatar
**Endpoint:** `GET /api/telos/get-balance-for-avatar`

**Description:** Retrieves the token balance for the Telos account associated with a specific avatar.

**Authorization:** Required

**Query Parameters:**
- `avatarId` (Guid) - The unique identifier of the avatar
- `code` (string) - The contract code for the token
- `symbol` (string) - The symbol of the token

**Response:** `OASISResult<string>`

---

### 9. Link Telos Account to Avatar
**Endpoint:** `POST /api/telos/{avatarId}/{telosAccountName}`

**Description:** Links a Telos account to a specific avatar.

**Authorization:** Required

**Path Parameters:**
- `avatarId` (Guid) - The unique identifier of the avatar
- `telosAccountName` (string) - The name of the Telos account to link

**Request Body:**
```json
{
  "walletId": "guid"
}
```

**Request Body Parameters:**
- `walletId` (Guid) - The wallet ID associated with the avatar

**Response:** `OASISResult<Guid>`

---

## Enum Types

### ProviderType
The `ProviderType` enum is used to specify different OASIS provider types. The relevant value for Telos operations is:

```csharp
public enum ProviderType
{
    None,
    All,
    Default,
    SolanaOASIS,
    ArbitrumOASIS,
    EthereumOASIS,
    PolygonOASIS,
    EOSIOOASIS,
    TelosOASIS,        // Used in TelosController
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
    IPFSOASIS,
    PinataOASIS,
    HoloOASIS,
    MongoDBOASIS,
    Neo4jOASIS,
    SQLLiteDBOASIS,
    SQLServerDBOASIS,
    OracleDBOASIS,
    GoogleCloudOASIS,
    AzureStorageOASIS,
    AzureCosmosDBOASIS,
    AWSOASIS,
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

## Data Types

### OASISResult<T>
All endpoints return an `OASISResult<T>` wrapper that contains:
- The actual result data of type `T`
- Error handling information
- Success/failure status

### GetAccountResponseDto
Represents detailed Telos account information including account details, permissions, and other blockchain-specific data.

### IAvatar
Interface representing an avatar entity with properties for user identification and management.

## Notes
- All endpoints require authorization
- The controller uses the TelosOASIS provider for blockchain operations
- Account linking operations use the KeyManager for secure key management
- All operations are synchronous (no async endpoints in this controller)
