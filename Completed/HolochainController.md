# HolochainController API Documentation

## Overview
The HolochainController provides endpoints for managing Holochain agent IDs, linking them to avatars, and retrieving HoloFuel balances. All endpoints require authorization.

**Base Route:** `/api/holochain`

## Endpoints

### 1. Get Holochain Agent IDs for Avatar

**Endpoint:** `GET /api/holochain/get-holochain-agentids-for-avatar`

**Description:** Retrieves the Holochain Agent ID(s) for the given Avatar.

**Parameters:**
- `avatarId` (Guid, required) - The unique identifier of the avatar

**Request Example:**
```http
GET /api/holochain/get-holochain-agentids-for-avatar?avatarId=12345678-1234-1234-1234-123456789012
```

**Response:** `OASISResult<List<string>>`
```json
{
  "result": [
    "agent_id_1",
    "agent_id_2"
  ],
  "isError": false,
  "isWarning": false,
  "message": "",
  "detailedMessage": "",
  "resultsCount": 2,
  "errorCount": 0,
  "warningCount": 0,
  "savedCount": 0,
  "loadedCount": 1,
  "deletedCount": 0,
  "hasAnyHolonsChanged": false,
  "innerMessages": [],
  "stackTraces": [],
  "metaData": {},
  "errorCode": "",
  "isSaved": false,
  "isLoaded": true,
  "isDeleted": false
}
```

---

### 2. Get Holochain Agent Private Keys for Avatar

**Endpoint:** `GET /api/holochain/get-holochain-agent-private-keys-for-avatar`

**Description:** Retrieves the Holochain Agent's private keys for the given Avatar.

**Parameters:**
- `avatarId` (Guid, required) - The unique identifier of the avatar

**Request Example:**
```http
GET /api/holochain/get-holochain-agent-private-keys-for-avatar?avatarId=12345678-1234-1234-1234-123456789012
```

**Response:** `OASISResult<List<string>>`
```json
{
  "result": [
    "private_key_1",
    "private_key_2"
  ],
  "isError": false,
  "isWarning": false,
  "message": "",
  "detailedMessage": "",
  "resultsCount": 2,
  "errorCount": 0,
  "warningCount": 0,
  "savedCount": 0,
  "loadedCount": 1,
  "deletedCount": 0,
  "hasAnyHolonsChanged": false,
  "innerMessages": [],
  "stackTraces": [],
  "metaData": {},
  "errorCode": "",
  "isSaved": false,
  "isLoaded": true,
  "isDeleted": false
}
```

---

### 3. Get Avatar ID for Holochain Agent ID

**Endpoint:** `GET /api/holochain/get-avatar-id-for-holochain-agentid`

**Description:** Retrieves the Avatar ID for the given Holochain agent ID.

**Parameters:**
- `agentId` (string, required) - The Holochain agent ID

**Request Example:**
```http
GET /api/holochain/get-avatar-id-for-holochain-agentid?agentId=agent_12345
```

**Response:** `OASISResult<Guid>`
```json
{
  "result": "12345678-1234-1234-1234-123456789012",
  "isError": false,
  "isWarning": false,
  "message": "",
  "detailedMessage": "",
  "resultsCount": 1,
  "errorCount": 0,
  "warningCount": 0,
  "savedCount": 0,
  "loadedCount": 1,
  "deletedCount": 0,
  "hasAnyHolonsChanged": false,
  "innerMessages": [],
  "stackTraces": [],
  "metaData": {},
  "errorCode": "",
  "isSaved": false,
  "isLoaded": true,
  "isDeleted": false
}
```

---

### 4. Get Avatar for Holochain Agent ID

**Endpoint:** `GET /api/holochain/get-avatar-for-holochain-agentid`

**Description:** Retrieves the Avatar for the given Holochain agent ID.

**Parameters:**
- `agentId` (string, required) - The Holochain agent ID

**Request Example:**
```http
GET /api/holochain/get-avatar-for-holochain-agentid?agentId=agent_12345
```

**Response:** `OASISResult<IAvatar>`
```json
{
  "result": {
    "id": "12345678-1234-1234-1234-123456789012",
    "title": "Dr.",
    "firstName": "John",
    "lastName": "Doe",
    "fullName": "John Doe",
    "fullNameWithTitle": "Dr. John Doe",
    "username": "johndoe",
    "email": "john.doe@example.com",
    "password": "encrypted_password",
    "avatarType": {
      "value": 1,
      "name": "User"
    },
    "acceptTerms": true,
    "isVerified": true,
    "jwtToken": "jwt_token_string",
    "passwordReset": null,
    "refreshToken": "refresh_token_string",
    "refreshTokens": [],
    "resetToken": null,
    "resetTokenExpires": null,
    "verificationToken": "verification_token",
    "verified": "2024-01-01T00:00:00Z",
    "lastBeamedIn": "2024-01-01T00:00:00Z",
    "lastBeamedOut": null,
    "isBeamedIn": true,
    "providerWallets": {},
    "providerUsername": {}
  },
  "isError": false,
  "isWarning": false,
  "message": "",
  "detailedMessage": "",
  "resultsCount": 1,
  "errorCount": 0,
  "warningCount": 0,
  "savedCount": 0,
  "loadedCount": 1,
  "deletedCount": 0,
  "hasAnyHolonsChanged": false,
  "innerMessages": [],
  "stackTraces": [],
  "metaData": {},
  "errorCode": "",
  "isSaved": false,
  "isLoaded": true,
  "isDeleted": false
}
```

---

### 5. Get HoloFuel Balance for Agent ID

**Endpoint:** `GET /api/holochain/get-holo-fuel-balance-for-agentId`

**Description:** Retrieves the HoloFuel balance for the given agent ID.

**Parameters:**
- `agentID` (string, required) - The Holochain agent ID

**Request Example:**
```http
GET /api/holochain/get-holo-fuel-balance-for-agentId?agentID=agent_12345
```

**Response:** `OASISResult<string>`
```json
{
  "result": "1000.50",
  "isError": false,
  "isWarning": false,
  "message": "",
  "detailedMessage": "",
  "resultsCount": 1,
  "errorCount": 0,
  "warningCount": 0,
  "savedCount": 0,
  "loadedCount": 1,
  "deletedCount": 0,
  "hasAnyHolonsChanged": false,
  "innerMessages": [],
  "stackTraces": [],
  "metaData": {},
  "errorCode": "",
  "isSaved": false,
  "isLoaded": true,
  "isDeleted": false
}
```

---

### 6. Get HoloFuel Balance for Avatar

**Endpoint:** `GET /api/holochain/get-holo-fuel-balance-for-avatar`

**Description:** Retrieves the HoloFuel balance for the given avatar.

**Parameters:**
- `avatarId` (Guid, required) - The unique identifier of the avatar

**Request Example:**
```http
GET /api/holochain/get-holo-fuel-balance-for-avatar?avatarId=12345678-1234-1234-1234-123456789012
```

**Response:** `OASISResult<string>`
```json
{
  "result": "1000.50",
  "isError": false,
  "isWarning": false,
  "message": "",
  "detailedMessage": "",
  "resultsCount": 1,
  "errorCount": 0,
  "warningCount": 0,
  "savedCount": 0,
  "loadedCount": 1,
  "deletedCount": 0,
  "hasAnyHolonsChanged": false,
  "innerMessages": [],
  "stackTraces": [],
  "metaData": {},
  "errorCode": "",
  "isSaved": false,
  "isLoaded": true,
  "isDeleted": false
}
```

---

### 7. Link Holochain Agent ID to Avatar

**Endpoint:** `POST /api/holochain/{avatarId}/{holochainAgentId}`

**Description:** Links a given Holochain Agent ID to the given avatar.

**Parameters:**
- `walletId` (Guid, required) - The ID of the wallet (if any)
- `avatarId` (Guid, required) - The ID of the avatar (path parameter)
- `holochainAgentId` (string, required) - The Holochain agent ID (path parameter)
- `providerToLoadSaveAvatarTo` (ProviderType, optional) - The provider type to load/save avatar to (default: Default)

**Request Example:**
```http
POST /api/holochain/12345678-1234-1234-1234-123456789012/agent_12345
Content-Type: application/json

{
  "walletId": "87654321-4321-4321-4321-210987654321",
  "providerToLoadSaveAvatarTo": 0
}
```

**Response:** `OASISResult<Guid>`
```json
{
  "result": "12345678-1234-1234-1234-123456789012",
  "isError": false,
  "isWarning": false,
  "message": "Holochain Agent ID successfully linked to avatar",
  "detailedMessage": "",
  "resultsCount": 1,
  "errorCount": 0,
  "warningCount": 0,
  "savedCount": 1,
  "loadedCount": 0,
  "deletedCount": 0,
  "hasAnyHolonsChanged": true,
  "innerMessages": [],
  "stackTraces": [],
  "metaData": {},
  "errorCode": "",
  "isSaved": true,
  "isLoaded": false,
  "isDeleted": false
}
```

---

## Data Types

### ProviderType Enum

The `ProviderType` enum defines the available provider types in the OASIS system:

```csharp
public enum ProviderType
{
    None = 0,
    All = 1,
    Default = 2,
    SolanaOASIS = 3,           // Chains
    ArbitrumOASIS = 4,
    EthereumOASIS = 5,
    PolygonOASIS = 6,
    EOSIOOASIS = 7,
    TelosOASIS = 8,
    SEEDSOASIS = 9,
    LoomOASIS = 10,
    TONOASIS = 11,
    StellarOASIS = 12,
    BlockStackOASIS = 13,
    HashgraphOASIS = 14,
    ElrondOASIS = 15,
    TRONOASIS = 16,
    CosmosBlockChainOASIS = 17,
    RootstockOASIS = 18,
    ChainLinkOASIS = 19,
    IPFSOASIS = 20,            // IPFS
    PinataOASIS = 21,
    HoloOASIS = 22,            // Holochain
    MongoDBOASIS = 23,         // Databases
    Neo4jOASIS = 24,
    SQLLiteDBOASIS = 25,
    SQLServerDBOASIS = 26,
    OracleDBOASIS = 27,
    GoogleCloudOASIS = 28,     // Clouds
    AzureStorageOASIS = 29,
    AzureCosmosDBOASIS = 30,
    AWSOASIS = 31,
    UrbitOASIS = 32,           // Other
    ThreeFoldOASIS = 33,
    PLANOASIS = 34,
    HoloWebOASIS = 35,
    SOLIDOASIS = 36,
    ActivityPubOASIS = 37,
    ScuttlebuttOASIS = 38,
    LocalFileOASIS = 39
}
```

### IAvatar Interface

The `IAvatar` interface represents an avatar in the OASIS system with the following key properties:

```csharp
public interface IAvatar : IHolonBase
{
    // Provider-related properties
    Dictionary<ProviderType, List<IProviderWallet>> ProviderWallets { get; set; }
    Dictionary<ProviderType, string> ProviderUsername { get; set; }
    
    // Basic avatar information
    string Title { get; set; }
    string FirstName { get; set; }
    string LastName { get; set; }
    string FullName { get; }                    // Computed property
    string FullNameWithTitle { get; }           // Computed property
    string Username { get; set; }
    string Email { get; set; }
    string Password { get; set; }
    EnumValue<AvatarType> AvatarType { get; set; }
    
    // Authentication and verification
    bool AcceptTerms { get; set; }
    bool IsVerified { get; }                    // Computed property
    string JwtToken { get; set; }
    string RefreshToken { get; set; }
    List<RefreshToken> RefreshTokens { get; set; }
    string ResetToken { get; set; }
    DateTime? ResetTokenExpires { get; set; }
    string VerificationToken { get; set; }
    DateTime? Verified { get; set; }
    DateTime? PasswordReset { get; set; }
    
    // Session management
    DateTime? LastBeamedIn { get; set; }
    DateTime? LastBeamedOut { get; set; }
    bool IsBeamedIn { get; set; }
    
    // Methods
    bool OwnsToken(string token);
    Task<OASISResult<IAvatar>> SaveAsync(...);
    OASISResult<IAvatar> Save(...);
}
```

### OASISResult<T> Class

The `OASISResult<T>` class is a generic wrapper that provides comprehensive result information:

```csharp
public class OASISResult<T>
{
    // Core result data
    public T Result { get; set; }
    
    // Status flags
    public bool IsError { get; set; }
    public bool IsWarning { get; set; }
    public bool IsSaved { get; set; }
    public bool IsLoaded { get; set; }
    public bool IsDeleted { get; set; }
    public bool HasAnyHolonsChanged { get; set; }
    
    // Messages and error handling
    public string Message { get; set; }
    public string DetailedMessage { get; set; }
    public string ErrorCode { get; set; }
    public List<string> InnerMessages { get; set; }
    public List<string> StackTraces { get; set; }
    public Exception Exception { get; set; }
    
    // Counters
    public int ResultsCount { get; set; }
    public int ErrorCount { get; set; }
    public int WarningCount { get; set; }
    public int SavedCount { get; set; }
    public int LoadedCount { get; set; }
    public int DeletedCount { get; set; }
    
    // Additional metadata
    public Dictionary<string, string> MetaData { get; set; }
}
```

## Authentication

All endpoints in this controller require authorization. Ensure that the request includes a valid JWT token in the Authorization header:

```http
Authorization: Bearer <your_jwt_token>
```

## Error Handling

The API uses the `OASISResult<T>` wrapper for all responses, which includes comprehensive error information. Check the `IsError` property and `Message` field for error details.

## Notes

- The HoloFuel balance endpoints (5 and 6) currently return empty results as they are not fully implemented
- The `LinkHolochainAgentIdToAvatar` endpoint uses path parameters for `avatarId` and `holochainAgentId`, while `walletId` and `providerToLoadSaveAvatarTo` are sent in the request body
- All GUID parameters should be in the standard UUID format: `xxxxxxxx-xxxx-xxxx-xxxx-xxxxxxxxxxxx`
