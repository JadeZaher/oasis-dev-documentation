# EOSIO Controller API Documentation

## Overview
The EOSIO Controller provides endpoints for managing EOSIO blockchain interactions within the OASIS API. It handles account management, balance queries, and linking EOSIO accounts to avatars.

**Base Route:** `/api/eosio`

**Authentication:** All endpoints require authorization (`[Authorize]` attribute)

---

## Endpoints

### 1. Get EOSIO Account Names for Avatar

**Endpoint:** `GET /api/eosio/get-eosio-account-name-for-avatar`

**Description:** Retrieves the EOSIO account names associated with a specific avatar.

**Parameters:**
- `avatarId` (Guid, Query Parameter) - The unique identifier of the avatar

**Response Type:** `OASISResult<List<string>>`

**Example Request:**
```http
GET /api/eosio/get-eosio-account-name-for-avatar?avatarId=12345678-1234-1234-1234-123456789012
```

---

### 2. Get EOSIO Account Private Key for Avatar

**Endpoint:** `GET /api/eosio/get-eosio-account-private-key-for-avatar`

**Description:** Retrieves the EOSIO private key associated with a specific avatar.

**Parameters:**
- `avatarId` (Guid, Query Parameter) - The unique identifier of the avatar

**Response Type:** `OASISResult<string>`

**Example Request:**
```http
GET /api/eosio/get-eosio-account-private-key-for-avatar?avatarId=12345678-1234-1234-1234-123456789012
```

---

### 3. Get EOSIO Account

**Endpoint:** `GET /api/eosio/get-eosio-account`

**Description:** Retrieves detailed information about a specific EOSIO account.

**Parameters:**
- `eosioAccountName` (string, Query Parameter) - The EOSIO account name

**Response Type:** `OASISResult<GetAccountResponseDto>`

**Example Request:**
```http
GET /api/eosio/get-eosio-account?eosioAccountName=myeosaccount
```

---

### 4. Get EOSIO Account for Avatar

**Endpoint:** `GET /api/eosio/get-eosio-account-for-avatar`

**Description:** Retrieves the EOSIO account information associated with a specific avatar.

**Parameters:**
- `avatarId` (Guid, Query Parameter) - The unique identifier of the avatar

**Response Type:** `OASISResult<GetAccountResponseDto>`

**Example Request:**
```http
GET /api/eosio/get-eosio-account-for-avatar?avatarId=12345678-1234-1234-1234-123456789012
```

---

### 5. Get Avatar ID for EOSIO Account Name

**Endpoint:** `GET /api/eosio/get-avatar-id-for-eosio-account-name`

**Description:** Retrieves the avatar ID associated with a specific EOSIO account name.

**Parameters:**
- `eosioAccountName` (string, Query Parameter) - The EOSIO account name

**Response Type:** `OASISResult<string>`

**Example Request:**
```http
GET /api/eosio/get-avatar-id-for-eosio-account-name?eosioAccountName=myeosaccount
```

---

### 6. Get Avatar for EOSIO Account Name

**Endpoint:** `GET /api/eosio/get-avatar-for-eosio-account-name`

**Description:** Retrieves the complete avatar information associated with a specific EOSIO account name.

**Parameters:**
- `eosioAccountName` (string, Query Parameter) - The EOSIO account name

**Response Type:** `OASISResult<IAvatar>`

**Example Request:**
```http
GET /api/eosio/get-avatar-for-eosio-account-name?eosioAccountName=myeosaccount
```

---

### 7. Get Balance for EOSIO Account

**Endpoint:** `GET /api/eosio/get-balance-for-eosio-account`

**Description:** Retrieves the token balance for a specific EOSIO account.

**Parameters:**
- `eosioAccountName` (string, Query Parameter) - The EOSIO account name
- `code` (string, Query Parameter) - The token contract code
- `symbol` (string, Query Parameter) - The token symbol

**Response Type:** `OASISResult<string>`

**Example Request:**
```http
GET /api/eosio/get-balance-for-eosio-account?eosioAccountName=myeosaccount&code=eosio.token&symbol=EOS
```

---

### 8. Get Balance for Avatar

**Endpoint:** `GET /api/eosio/get-balance-for-avatar`

**Description:** Retrieves the token balance for the EOSIO account associated with a specific avatar.

**Parameters:**
- `avatarId` (Guid, Query Parameter) - The unique identifier of the avatar
- `code` (string, Query Parameter) - The token contract code
- `symbol` (string, Query Parameter) - The token symbol

**Response Type:** `OASISResult<string>`

**Example Request:**
```http
GET /api/eosio/get-balance-for-avatar?avatarId=12345678-1234-1234-1234-123456789012&code=eosio.token&symbol=EOS
```

---

### 9. Link EOSIO Account to Avatar

**Endpoint:** `POST /api/eosio/{avatarId}/{eosioAccountName}`

**Description:** Links an EOSIO account to a specific avatar.

**Parameters:**
- `walletId` (Guid, Body Parameter) - The ID of the wallet (if any)
- `avatarId` (Guid, Route Parameter) - The unique identifier of the avatar
- `eosioAccountName` (string, Route Parameter) - The EOSIO account name to link

**Response Type:** `OASISResult<Guid>`

**Request Body:**
```json
{
  "walletId": "12345678-1234-1234-1234-123456789012"
}
```

**Example Request:**
```http
POST /api/eosio/12345678-1234-1234-1234-123456789012/myeosaccount
Content-Type: application/json

{
  "walletId": "87654321-4321-4321-4321-210987654321"
}
```

---

## Data Types

### GetAccountResponseDto
Represents detailed EOSIO account information.

```json
{
  "account_name": "string",
  "head_block_num": 0,
  "head_block_time": "string",
  "last_code_update": "string",
  "created": "string",
  "refund_request": {
    "owner": "string",
    "request_time": "string",
    "net_amount": "string",
    "cpu_amount": "string"
  },
  "ram_quota": "string",
  "net_limit": {
    "max": "string",
    "available": "string",
    "used": "string"
  },
  "cpu_limit": {
    "max": "string",
    "available": "string",
    "used": "string"
  },
  "total_resources": {
    "owner": "string",
    "ram_bytes": "string",
    "net_weight": "string",
    "cpu_weight": "string"
  },
  "core_liquid_balance": "string",
  "self_delegated_bandwidth": {
    "from": "string",
    "to": "string",
    "net_weight": "string",
    "cpu_weight": "string"
  },
  "net_weight": "string",
  "cpu_weight": "string",
  "ram_usage": "string",
  "privileged": true,
  "permissions": [
    {
      "parent": "string",
      "perm_name": "string",
      "required_auth": {
        "waits": [
          {
            "wait_sec": 0,
            "weight": 0
          }
        ],
        "keys": [
          {
            "key": "string",
            "weight": 0
          }
        ],
        "threshold": 0,
        "accounts": [
          {
            "weight": 0,
            "permission": {
              "parent": "string",
              "perm_name": "string",
              "required_auth": {}
            }
          }
        ]
      }
    }
  ],
  "voter_info": {
    "owner": "string",
    "proxy": "string",
    "producers": ["string"],
    "staked": "string",
    "last_vote_weight": "string",
    "proxied_vote_weight": "string",
    "is_proxy": 0,
    "flags1": 0,
    "reserved2": 0,
    "reserved3": "string"
  }
}
```

### IAvatar Interface
Represents an avatar in the OASIS system with the following key properties:

```json
{
  "id": "guid",
  "title": "string",
  "firstName": "string",
  "lastName": "string",
  "fullName": "string",
  "fullNameWithTitle": "string",
  "username": "string",
  "email": "string",
  "password": "string",
  "avatarType": "AvatarType enum value",
  "acceptTerms": true,
  "isVerified": true,
  "jwtToken": "string",
  "passwordReset": "datetime",
  "refreshToken": "string",
  "refreshTokens": ["RefreshToken objects"],
  "resetToken": "string",
  "resetTokenExpires": "datetime",
  "verificationToken": "string",
  "verified": "datetime",
  "lastBeamedIn": "datetime",
  "lastBeamedOut": "datetime",
  "isBeamedIn": true,
  "providerWallets": {
    "ProviderType enum": ["IProviderWallet objects"]
  },
  "providerUsername": {
    "ProviderType enum": "string"
  }
}
```

---

## Enum Types

### ProviderType
Defines the available provider types in the OASIS system:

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

---

## Notes

- All endpoints require authentication via the `[Authorize]` attribute
- The controller uses the EOSIOOASIS provider for blockchain interactions
- All responses are wrapped in `OASISResult<T>` for consistent error handling
- GUID parameters should be in the standard UUID format
- EOSIO account names follow EOSIO naming conventions (12 characters, lowercase letters and numbers 1-5)
- Token symbols and contract codes should match the actual EOSIO blockchain configuration
