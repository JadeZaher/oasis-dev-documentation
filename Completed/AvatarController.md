# AvatarController API Documentation

This document provides comprehensive documentation for all endpoints in the AvatarController, including request/response models and enum types.

## Base URL
All endpoints are prefixed with: `/api/avatar`

## Authentication & Authorization
- Some endpoints require authentication (marked with `[Authorize]`)
- Some endpoints require Wizard-level authorization (marked with `[Authorize(AvatarType.Wizard)]`)

## Enum Types

### ProviderType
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

### AvatarType
```csharp
public enum AvatarType
{
    Wizard,
    User,
    System
}
```

## Request Models

### RegisterRequest
```json
{
  "title": "string",
  "firstName": "string (required)",
  "lastName": "string (required)",
  "avatarType": "string (required)",
  "email": "string (required, email format)",
  "username": "string (required)",
  "password": "string (required, min 6 characters)",
  "confirmPassword": "string (required, must match password)",
  "createdOASISType": "OASISType enum",
  "acceptTerms": "boolean (required, must be true)"
}
```

### AuthenticateRequest
```json
{
  "username": "string (required)",
  "password": "string (required)",
  "providerType": "string",
  "setGlobally": "boolean",
  "autoFailOverMode": "string (default: 'default')",
  "autoReplicationMode": "string (default: 'default')",
  "autoLoadBalanceMode": "string (default: 'default')",
  "autoFailOverProviders": "string",
  "autoReplicationProviders": "string",
  "autoLoadBalanceProviders": "string",
  "waitForAutoReplicationResult": "boolean",
  "showDetailedSettings": "boolean (default: true)"
}
```

### CreateRequest
```json
{
  "title": "string",
  "firstName": "string (required)",
  "lastName": "string (required)",
  "avatarType": "string (required)",
  "email": "string (required, email format)",
  "username": "string (required)",
  "password": "string (required, min 6 characters)",
  "confirmPassword": "string (required, must match password)",
  "createdOASISType": "OASISType enum"
}
```

### UpdateRequest
```json
{
  "title": "string",
  "firstName": "string",
  "lastName": "string",
  "username": "string",
  "avatarType": "string (AvatarType enum)",
  "email": "string (email format)",
  "password": "string (min 6 characters)",
  "confirmPassword": "string (must match password)"
}
```

### ForgotPasswordRequest
```json
{
  "email": "string (required, email format)"
}
```

### ResetPasswordRequest
```json
{
  "token": "string (required)",
  "oldPassword": "string (required, min 6 characters)",
  "newPassword": "string (required, min 6 characters)",
  "confirmNewPassword": "string (required, must match newPassword)"
}
```

### VerifyEmailRequest
```json
{
  "token": "string (required)"
}
```

### ValidateResetTokenRequest
```json
{
  "token": "string (required)"
}
```

### RevokeTokenRequest
```json
{
  "token": "string"
}
```

### AddRemoveKarmaToAvatarRequest
```json
{
  "karmaType": "string",
  "karmaSourceType": "string",
  "karamSourceTitle": "string",
  "karmaSourceDesc": "string"
}
```

## Endpoints

### Authentication & Registration

#### POST /api/avatar/register
Register a new avatar.

**Request Body:** RegisterRequest

**Response:** OASISHttpResponseMessage<IAvatar>

---

#### POST /api/avatar/register/{providerType}/{setGlobally}
Register a new avatar with specific provider.

**Path Parameters:**
- `providerType`: ProviderType enum
- `setGlobally`: boolean

**Request Body:** RegisterRequest

**Response:** OASISHttpResponseMessage<IAvatar>

---

#### GET /api/avatar/verify-email
Verify email with token from query parameter.

**Query Parameters:**
- `token`: string

**Response:** OASISHttpResponseMessage<bool>

---

#### GET /api/avatar/verify-email/{providerType}/{setGlobally}
Verify email with specific provider.

**Path Parameters:**
- `providerType`: ProviderType enum
- `setGlobally`: boolean

**Query Parameters:**
- `token`: string

**Response:** OASISHttpResponseMessage<bool>

---

#### POST /api/avatar/verify-email
Verify email using POST method.

**Request Body:** VerifyEmailRequest

**Response:** OASISHttpResponseMessage<bool>

---

#### POST /api/avatar/verify-email/{providerType}/{setGlobally}
Verify email using POST method with specific provider.

**Path Parameters:**
- `providerType`: ProviderType enum
- `setGlobally`: boolean

**Request Body:** VerifyEmailRequest

**Response:** OASISHttpResponseMessage<bool>

---

#### POST /api/avatar/authenticate
Authenticate and log in using avatar credentials.

**Request Body:** AuthenticateRequest

**Response:** OASISHttpResponseMessage<IAvatar>

---

#### POST /api/avatar/authenticate/{providerType}/{setGlobally}/{autoReplicationMode}/{autoFailOverMode}/{autoLoadBalanceMode}/{autoReplicationProviders}/{autoFailOverProviders}/{AutoLoadBalanceProviders}/{waitForAutoReplicationResult}/{showDetailedSettings}
Authenticate with advanced configuration options.

**Path Parameters:**
- `providerType`: string
- `setGlobally`: boolean
- `autoReplicationMode`: string
- `autoFailOverMode`: string
- `autoLoadBalanceMode`: string
- `autoReplicationProviders`: string
- `autoFailOverProviders`: string
- `AutoLoadBalanceProviders`: string
- `waitForAutoReplicationResult`: boolean
- `showDetailedSettings`: boolean

**Request Body:** AuthenticateRequest

**Response:** OASISHttpResponseMessage<IAvatar>

---

#### POST /api/avatar/authenticate-token/{JWTToken}
Authenticate using JWT token.

**Path Parameters:**
- `JWTToken`: string

**Response:** OASISHttpResponseMessage<string>

---

#### POST /api/avatar/authenticate-token/{JWTToken}/{providerType}/{setGlobally}
Authenticate using JWT token with specific provider.

**Path Parameters:**
- `JWTToken`: string
- `providerType`: ProviderType enum
- `setGlobally`: boolean

**Response:** OASISHttpResponseMessage<string>

---

#### POST /api/avatar/refresh-token
Refresh authentication token.

**Response:** OASISHttpResponseMessage<IAvatar>

---

#### POST /api/avatar/refresh-token/{providerType}/{setGlobally}
Refresh authentication token with specific provider.

**Path Parameters:**
- `providerType`: ProviderType enum
- `setGlobally`: boolean

**Response:** OASISHttpResponseMessage<IAvatar>

---

#### POST /api/avatar/revoke-token
**[Authorize Required]** Revoke authentication token.

**Request Body:** RevokeTokenRequest

**Response:** OASISHttpResponseMessage<string>

---

#### POST /api/avatar/revoke-token/{providerType}/{setGlobally}
**[Authorize Required]** Revoke authentication token with specific provider.

**Path Parameters:**
- `providerType`: ProviderType enum
- `setGlobally`: boolean

**Request Body:** RevokeTokenRequest

**Response:** OASISHttpResponseMessage<string>

---

### Password Management

#### POST /api/avatar/forgot-password
Request password reset.

**Request Body:** ForgotPasswordRequest

**Response:** OASISHttpResponseMessage<string>

---

#### POST /api/avatar/forgot-password/{providerType}/{setGlobally}
Request password reset with specific provider.

**Path Parameters:**
- `providerType`: ProviderType enum
- `setGlobally`: boolean

**Request Body:** ForgotPasswordRequest

**Response:** OASISHttpResponseMessage<string>

---

#### POST /api/avatar/validate-reset-token
Validate password reset token.

**Request Body:** ValidateResetTokenRequest

**Response:** OASISHttpResponseMessage<string>

---

#### POST /api/avatar/validate-reset-token/{providerType}/{setGlobally}
Validate password reset token with specific provider.

**Path Parameters:**
- `providerType`: ProviderType enum
- `setGlobally`: boolean

**Request Body:** ValidateResetTokenRequest

**Response:** OASISHttpResponseMessage<string>

---

#### POST /api/avatar/reset-password
Reset password using token.

**Request Body:** ResetPasswordRequest

**Response:** OASISHttpResponseMessage<string>

---

#### POST /api/avatar/reset-password/{providerType}/{setGlobally}
Reset password using token with specific provider.

**Path Parameters:**
- `providerType`: ProviderType enum
- `setGlobally`: boolean

**Request Body:** ResetPasswordRequest

**Response:** OASISHttpResponseMessage<string>

---

### Avatar Management

#### POST /api/avatar/create/{model}
**[Authorize(AvatarType.Wizard) Required]** Create a new avatar.

**Request Body:** CreateRequest

**Response:** OASISHttpResponseMessage<IAvatar>

---

#### POST /api/avatar/create/{model}/{providerType}/{setGlobally}
**[Authorize(AvatarType.Wizard) Required]** Create a new avatar with specific provider.

**Path Parameters:**
- `providerType`: ProviderType enum
- `setGlobally`: boolean

**Request Body:** CreateRequest

**Response:** OASISHttpResponseMessage<IAvatar>

---

#### GET /api/avatar/get-terms
Get terms and conditions.

**Response:** OASISHttpResponseMessage<string>

---

### Avatar Portraits

#### GET /api/avatar/get-avatar-portrait/{id}
**[Authorize Required]** Get avatar portrait by ID.

**Path Parameters:**
- `id`: Guid

**Response:** OASISHttpResponseMessage<AvatarPortrait>

---

#### GET /api/avatar/get-avatar-portrait/{id}/{providerType}/{setGlobally}
**[Authorize Required]** Get avatar portrait by ID with specific provider.

**Path Parameters:**
- `id`: Guid
- `providerType`: ProviderType enum
- `setGlobally`: boolean

**Response:** OASISHttpResponseMessage<AvatarPortrait>

---

#### GET /api/avatar/get-avatar-portrait-by-username/{username}
**[Authorize Required]** Get avatar portrait by username.

**Path Parameters:**
- `username`: string

**Response:** OASISHttpResponseMessage<AvatarPortrait>

---

#### GET /api/avatar/get-avatar-portrait-by-username/{username}/{providerType}/{setGlobally}
**[Authorize Required]** Get avatar portrait by username with specific provider.

**Path Parameters:**
- `username`: string
- `providerType`: ProviderType enum
- `setGlobally`: boolean

**Response:** OASISHttpResponseMessage<AvatarPortrait>

---

#### GET /api/avatar/get-avatar-portrait-by-email/{email}
**[Authorize Required]** Get avatar portrait by email.

**Path Parameters:**
- `email`: string

**Response:** OASISHttpResponseMessage<AvatarPortrait>

---

#### GET /api/avatar/get-avatar-portrait-by-email/{email}/{providerType}/{setGlobally}
**[Authorize Required]** Get avatar portrait by email with specific provider.

**Path Parameters:**
- `email`: string
- `providerType`: ProviderType enum
- `setGlobally`: boolean

**Response:** OASISHttpResponseMessage<AvatarPortrait>

---

#### POST /api/avatar/upload-avatar-portrait
**[Authorize Required]** Upload avatar portrait.

**Request Body:** AvatarPortrait

**Response:** OASISHttpResponseMessage<bool>

---

#### POST /api/avatar/upload-avatar-portrait/{providerType}/{setGlobally}
**[Authorize Required]** Upload avatar portrait with specific provider.

**Path Parameters:**
- `providerType`: ProviderType enum
- `setGlobally`: boolean

**Request Body:** AvatarPortrait

**Response:** OASISHttpResponseMessage<bool>

---

### Avatar Details

#### GET /api/avatar/get-avatar-detail-by-id/{id:guid}
**[Authorize(AvatarType.Wizard) Required]** Get avatar detail by ID.

**Path Parameters:**
- `id`: Guid

**Response:** OASISHttpResponseMessage<IAvatarDetail>

---

#### GET /api/avatar/get-avatar-detail-by-id/{id:guid}/{providerType}/{setGlobally}
**[Authorize(AvatarType.Wizard) Required]** Get avatar detail by ID with specific provider.

**Path Parameters:**
- `id`: Guid
- `providerType`: ProviderType enum
- `setGlobally`: boolean

**Response:** OASISHttpResponseMessage<IAvatarDetail>

---

#### GET /api/avatar/get-avatar-detail-by-email/{email}
**[Authorize(AvatarType.Wizard) Required]** Get avatar detail by email.

**Path Parameters:**
- `email`: string

**Response:** OASISHttpResponseMessage<IAvatarDetail>

---

#### GET /api/avatar/get-avatar-detail-by-email/{email}/{providerType}/{setGlobally}
**[Authorize(AvatarType.Wizard) Required]** Get avatar detail by email with specific provider.

**Path Parameters:**
- `email`: string
- `providerType`: ProviderType enum
- `setGlobally`: boolean

**Response:** OASISHttpResponseMessage<IAvatarDetail>

---

#### GET /api/avatar/get-avatar-detail-by-username/{username}
**[Authorize(AvatarType.Wizard) Required]** Get avatar detail by username.

**Path Parameters:**
- `username`: string

**Response:** OASISHttpResponseMessage<IAvatarDetail>

---

#### GET /api/avatar/get-avatar-detail-by-username/{username}/{providerType}/{setGlobally}
**[Authorize(AvatarType.Wizard) Required]** Get avatar detail by username with specific provider.

**Path Parameters:**
- `username`: string
- `providerType`: ProviderType enum
- `setGlobally`: boolean

**Response:** OASISHttpResponseMessage<IAvatarDetail>

---

#### GET /api/avatar/get-all-avatar-details
**[Authorize(AvatarType.Wizard) Required]** Get all avatar details.

**Response:** OASISHttpResponseMessage<IEnumerable<IAvatarDetail>>

---

#### GET /api/avatar/get-all-avatar-details/{providerType}/{setGlobally}
**[Authorize(AvatarType.Wizard) Required]** Get all avatar details with specific provider.

**Path Parameters:**
- `providerType`: ProviderType enum
- `setGlobally`: boolean

**Response:** OASISHttpResponseMessage<IEnumerable<IAvatarDetail>>

---

### Avatar Retrieval

#### GET /api/avatar/get-all
Get all avatars.

**Response:** OASISHttpResponseMessage<IEnumerable<IAvatar>>

---

#### GET /api/avatar/get-all/{providerType}/{setGlobally}
Get all avatars with specific provider.

**Path Parameters:**
- `providerType`: ProviderType enum
- `setGlobally`: boolean

**Response:** OASISHttpResponseMessage<IEnumerable<IAvatar>>

---

#### GET /api/avatar/get-all-avatar-names
Get all avatar names.

**Query Parameters:**
- `includeUsernames`: boolean (default: true)
- `includeIds`: boolean (default: true)

**Response:** OASISHttpResponseMessage<IEnumerable<string>>

---

#### GET /api/avatar/get-all-avatar-names/{includeUsernames}/{includeIds}/{providerType}/{setGlobally}
Get all avatar names with specific provider.

**Path Parameters:**
- `includeUsernames`: boolean
- `includeIds`: boolean
- `providerType`: ProviderType enum
- `setGlobally`: boolean

**Response:** OASISHttpResponseMessage<IEnumerable<string>>

---

#### GET /api/avatar/get-all-avatar-names-grouped-by-name
Get all avatar names grouped by name.

**Query Parameters:**
- `includeUsernames`: boolean (default: true)
- `includeIds`: boolean (default: true)

**Response:** OASISHttpResponseMessage<Dictionary<string, List<string>>>

---

#### GET /api/avatar/get-all-avatar-names-grouped-by-name/{includeUsernames}/{includeIds}/{providerType}/{setGlobally}
Get all avatar names grouped by name with specific provider.

**Path Parameters:**
- `includeUsernames`: boolean
- `includeIds`: boolean
- `providerType`: ProviderType enum
- `setGlobally`: boolean

**Response:** OASISHttpResponseMessage<Dictionary<string, List<string>>>

---

#### GET /api/avatar/get-by-id/{id:guid}
Get avatar by ID.

**Path Parameters:**
- `id`: Guid

**Response:** OASISHttpResponseMessage<IAvatar>

---

#### GET /api/avatar/get-by-id/{id:guid}/{providerType}/{setGlobally}
Get avatar by ID with specific provider.

**Path Parameters:**
- `id`: Guid
- `providerType`: ProviderType enum
- `setGlobally`: boolean

**Response:** OASISHttpResponseMessage<IAvatar>

---

#### GET /api/avatar/get-by-username/{username}
Get avatar by username.

**Path Parameters:**
- `username`: string

**Response:** OASISHttpResponseMessage<IAvatar>

---

#### GET /api/avatar/get-by-username/{username}/{providerType}/{setGlobally}
Get avatar by username with specific provider.

**Path Parameters:**
- `username`: string
- `providerType`: ProviderType enum
- `setGlobally`: boolean

**Response:** OASISHttpResponseMessage<IAvatar>

---

#### GET /api/avatar/get-by-email/{email}
Get avatar by email.

**Path Parameters:**
- `email`: string

**Response:** OASISHttpResponseMessage<IAvatar>

---

#### GET /api/avatar/get-by-email/{email}/{providerType}/{setGlobally}
Get avatar by email with specific provider.

**Path Parameters:**
- `email`: string
- `providerType`: ProviderType enum
- `setGlobally`: boolean

**Response:** OASISHttpResponseMessage<IAvatar>

---

### Search

#### POST /api/avatar/search-avatar
Search avatars.

**Request Body:** SearchParams

**Response:** OASISHttpResponseMessage<ISearchResults>

---

#### POST /api/avatar/search-avatar/{providerType}/{setGlobally}
Search avatars with specific provider.

**Path Parameters:**
- `providerType`: ProviderType enum
- `setGlobally`: boolean

**Request Body:** SearchParams

**Response:** OASISHttpResponseMessage<ISearchResults>

---

### Karma Management

#### POST /api/avatar/add-karma-to-avatar/{avatarId}
Add karma to avatar.

**Path Parameters:**
- `avatarId`: Guid

**Request Body:** AddRemoveKarmaToAvatarRequest

**Response:** OASISHttpResponseMessage<KarmaAkashicRecord>

---

#### POST /api/avatar/add-karma-to-avatar/{addKarmaToAvatarRequest}/{avatarId}/{providerType}/{setGlobally}
Add karma to avatar with specific provider.

**Path Parameters:**
- `avatarId`: Guid
- `providerType`: ProviderType enum
- `setGlobally`: boolean

**Request Body:** AddRemoveKarmaToAvatarRequest

**Response:** OASISHttpResponseMessage<KarmaAkashicRecord>

---

#### POST /api/avatar/remove-karma-from-avatar/{avatarId}
Remove karma from avatar.

**Path Parameters:**
- `avatarId`: Guid

**Request Body:** AddRemoveKarmaToAvatarRequest

**Response:** OASISHttpResponseMessage<KarmaAkashicRecord>

---

#### POST /api/avatar/remove-karma-from-avatar/{addKarmaToAvatarRequest}/{avatarId}/{providerType}/{setGlobally}
Remove karma from avatar with specific provider.

**Path Parameters:**
- `avatarId`: Guid
- `providerType`: ProviderType enum
- `setGlobally`: boolean

**Request Body:** AddRemoveKarmaToAvatarRequest

**Response:** OASISHttpResponseMessage<KarmaAkashicRecord>

---

### Avatar Updates

#### PUT /api/avatar/update/{id:guid}
Update avatar by ID.

**Path Parameters:**
- `id`: Guid

**Request Body:** UpdateRequest

**Response:** OASISHttpResponseMessage<IAvatar>

---

#### PUT /api/avatar/update/{id:guid}/{providerType}/{setGlobally}
Update avatar by ID with specific provider.

**Path Parameters:**
- `id`: Guid
- `providerType`: ProviderType enum
- `setGlobally`: boolean

**Request Body:** UpdateRequest

**Response:** OASISHttpResponseMessage<IAvatar>

---

#### PUT /api/avatar/update-by-email/{email}
Update avatar by email.

**Path Parameters:**
- `email`: string

**Request Body:** UpdateRequest

**Response:** OASISHttpResponseMessage<IAvatar>

---

#### PUT /api/avatar/update-by-email/{email}/{providerType}/{setGlobally}
Update avatar by email with specific provider.

**Path Parameters:**
- `email`: string
- `providerType`: ProviderType enum
- `setGlobally`: boolean

**Request Body:** UpdateRequest

**Response:** OASISHttpResponseMessage<IAvatar>

---

#### PUT /api/avatar/update-by-username/{username}
Update avatar by username.

**Path Parameters:**
- `username`: string

**Request Body:** UpdateRequest

**Response:** OASISHttpResponseMessage<IAvatar>

---

#### PUT /api/avatar/update-by-username/{username}/{providerType}/{setGlobally}
Update avatar by username with specific provider.

**Path Parameters:**
- `username`: string
- `providerType`: ProviderType enum
- `setGlobally`: boolean

**Request Body:** UpdateRequest

**Response:** OASISHttpResponseMessage<IAvatar>

---

### Provider Account Linking

#### POST /api/avatar/link-telos-account-to-avatar
**[Authorize Required]** Link Telos account to avatar.

**Request Body:** LinkProviderKeyToAvatar

**Response:** OASISHttpResponseMessage<IAvatarDetail>

---

## Notes

- All endpoints return responses wrapped in `OASISHttpResponseMessage<T>` format
- Provider-specific endpoints allow you to specify which OASIS provider to use for the operation
- The `setGlobally` parameter determines if the provider setting applies only to the current request or all future requests
- Authentication endpoints support various auto-failover, auto-replication, and auto-load balancing modes
- Some endpoints require specific authorization levels (User, Wizard, or System)
- All GUID parameters in URLs are validated for proper format
- Email parameters are validated for proper email format
- Password fields have minimum length requirements and confirmation validation
