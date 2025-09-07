# KeysController API Documentation

## Overview
The KeysController provides endpoints for managing cryptographic keys, linking provider keys to avatars, and generating key pairs for various blockchain and storage providers in the OASIS API.

## Base URL
```
/api/keys
```

## Authentication
All endpoints require authorization via the `[Authorize]` attribute.

---

## Endpoints

### 1. Clear Cache
**POST** `/api/keys/clear_cache`

Clears the KeyManager's internal cache of keys.

**Request Body:** None

**Response:** `OASISResult<bool>`

---

### 2. Link Provider Public Key to Avatar by ID
**POST** `/api/keys/link_provider_public_key_to_avatar_by_id`

Links a given Avatar to a Provider's Public Key using the avatar's ID.

**Request Body:**
```json
{
  "walletId": "guid",
  "providerKey": "string",
  "showPublicKey": true,
  "showPrivateKey": false,
  "avatarID": "string",
  "avatarUsername": "string",
  "avatarEmail": "string",
  "providerType": "string"
}
```

**Response:** `OASISResult<Guid>`

---

### 3. Link Provider Public Key to Avatar by Username
**POST** `/api/keys/link_provider_public_key_to_avatar_by_username`

Links a given Avatar to a Provider's Public Key using the avatar's username.

**Request Body:**
```json
{
  "walletId": "guid",
  "providerKey": "string",
  "showPublicKey": true,
  "showPrivateKey": false,
  "avatarID": "string",
  "avatarUsername": "string",
  "avatarEmail": "string",
  "providerType": "string"
}
```

**Response:** `OASISResult<Guid>`

---

### 4. Link Provider Public Key to Avatar by Email
**POST** `/api/keys/link_provider_public_key_to_avatar_by_email`

Links a given Avatar to a Provider's Public Key using the avatar's email.

**Request Body:**
```json
{
  "walletId": "guid",
  "providerKey": "string",
  "showPublicKey": true,
  "showPrivateKey": false,
  "avatarID": "string",
  "avatarUsername": "string",
  "avatarEmail": "string",
  "providerType": "string"
}
```

**Response:** `OASISResult<Guid>`

---

### 5. Link Provider Private Key to Avatar by ID
**POST** `/api/keys/link_provider_private_key_to_avatar_by_id`

Links a given Avatar to a Provider's Private Key using the avatar's ID.

**Request Body:**
```json
{
  "walletId": "guid",
  "providerKey": "string",
  "showPublicKey": true,
  "showPrivateKey": false,
  "avatarID": "string",
  "avatarUsername": "string",
  "avatarEmail": "string",
  "providerType": "string"
}
```

**Response:** `OASISResult<Guid>`

---

### 6. Link Provider Private Key to Avatar by Username
**POST** `/api/keys/link_provider_private_key_to_avatar_by_username`

Links a given Avatar to a Provider's Private Key using the avatar's username.

**Request Body:**
```json
{
  "walletId": "guid",
  "providerKey": "string",
  "showPublicKey": true,
  "showPrivateKey": false,
  "avatarID": "string",
  "avatarUsername": "string",
  "avatarEmail": "string",
  "providerType": "string"
}
```

**Response:** `OASISResult<Guid>`

---

### 7. Generate Key Pair and Link Provider Keys to Avatar by ID
**POST** `/api/keys/generate_keypair_and_link_provider_keys_to_avatar_by_id`

Generates a new unique private/public keypair and then links to the given avatar for the given provider type using avatar ID.

**Request Body:**
```json
{
  "walletId": "guid",
  "providerKey": "string",
  "showPublicKey": true,
  "showPrivateKey": false,
  "avatarID": "string",
  "avatarUsername": "string",
  "avatarEmail": "string",
  "providerType": "string"
}
```

**Response:** `OASISResult<KeyPair>`

---

### 8. Generate Key Pair and Link Provider Keys to Avatar by Username
**POST** `/api/keys/generate_keypair_and_link_provider_keys_to_avatar_by_username`

Generates a new unique private/public keypair and then links to the given avatar for the given provider type using avatar username.

**Request Body:**
```json
{
  "walletId": "guid",
  "providerKey": "string",
  "showPublicKey": true,
  "showPrivateKey": false,
  "avatarID": "string",
  "avatarUsername": "string",
  "avatarEmail": "string",
  "providerType": "string"
}
```

**Response:** `OASISResult<KeyPair>`

---

### 9. Generate Key Pair and Link Provider Keys to Avatar by Email
**POST** `/api/keys/generate_keypair_and_link_provider_keys_to_avatar_by_email`

Generates a new unique private/public keypair and then links to the given avatar for the given provider type using avatar email.

**Request Body:**
```json
{
  "walletId": "guid",
  "providerKey": "string",
  "showPublicKey": true,
  "showPrivateKey": false,
  "avatarID": "string",
  "avatarUsername": "string",
  "avatarEmail": "string",
  "providerType": "string"
}
```

**Response:** `OASISResult<KeyPair>`

---

### 10. Get Provider Unique Storage Key for Avatar by ID
**GET** `/api/keys/get_provider_unique_storage_key_for_avatar_by_id`

Gets a given avatar's unique storage key for the given provider type using the avatar's ID.

**Query Parameters:**
```json
{
  "avatarID": "string",
  "avatarUsername": "string",
  "avatarEmail": "string",
  "providerType": "string"
}
```

**Response:** `OASISResult<string>`

---

### 11. Get Provider Unique Storage Key for Avatar by Username
**GET** `/api/keys/get_provider_unique_storage_key_for_avatar_by_username`

Gets a given avatar's unique storage key for the given provider type using the avatar's username.

**Query Parameters:**
```json
{
  "avatarID": "string",
  "avatarUsername": "string",
  "avatarEmail": "string",
  "providerType": "string"
}
```

**Response:** `OASISResult<string>`

---

### 12. Get Provider Unique Storage Key for Avatar by Email
**GET** `/api/keys/get_provider_unique_storage_key_for_avatar_by_email`

Gets a given avatar's unique storage key for the given provider type using the avatar's email.

**Query Parameters:**
```json
{
  "avatarID": "string",
  "avatarUsername": "string",
  "avatarEmail": "string",
  "providerType": "string"
}
```

**Response:** `OASISResult<string>`

---

### 13. Get Provider Private Key for Avatar by ID
**GET** `/api/keys/get_provider_private_key_for_avatar_by_id`

Gets a given avatar's private key for the given provider type using the avatar's ID.

**Query Parameters:**
```json
{
  "avatarID": "string",
  "avatarUsername": "string",
  "avatarEmail": "string",
  "providerType": "string"
}
```

**Response:** `OASISResult<List<string>>`

---

### 14. Get Provider Private Key for Avatar by Username
**GET** `/api/keys/get_provider_private_key_for_avatar_by_username`

Gets a given avatar's private key for the given provider type using the avatar's username.

**Query Parameters:**
```json
{
  "avatarID": "string",
  "avatarUsername": "string",
  "avatarEmail": "string",
  "providerType": "string"
}
```

**Response:** `OASISResult<List<string>>`

---

### 15. Get Provider Public Keys for Avatar by ID
**GET** `/api/keys/get_provider_public_keys_for_avatar_by_id`

Gets a given avatar's public keys for the given provider type using the avatar's ID.

**Query Parameters:**
```json
{
  "avatarID": "string",
  "avatarUsername": "string",
  "avatarEmail": "string",
  "providerType": "string"
}
```

**Response:** `OASISResult<List<string>>`

---

### 16. Get Provider Public Keys for Avatar by Username
**GET** `/api/keys/get_provider_public_keys_for_avatar_by_username`

Gets a given avatar's public keys for the given provider type using the avatar's username.

**Query Parameters:**
```json
{
  "avatarID": "string",
  "avatarUsername": "string",
  "avatarEmail": "string",
  "providerType": "string"
}
```

**Response:** `OASISResult<List<string>>`

---

### 17. Get Provider Public Keys for Avatar by Email
**GET** `/api/keys/get_provider_public_keys_for_avatar_by_email`

Gets a given avatar's public keys for the given provider type using the avatar's email.

**Query Parameters:**
```json
{
  "avatarID": "string",
  "avatarUsername": "string",
  "avatarEmail": "string",
  "providerType": "string"
}
```

**Response:** `OASISResult<List<string>>`

---

### 18. Get All Provider Public Keys for Avatar by ID
**GET** `/api/keys/get_all_provider_public_keys_for_avatar_by_id/{id}`

Gets a given avatar's public keys for all providers using the avatar's ID.

**Path Parameters:**
- `id` (Guid): The Avatar's ID

**Response:** `OASISResult<Dictionary<ProviderType, List<string>>>`

---

### 19. Get All Provider Public Keys for Avatar by Username
**GET** `/api/keys/get_all_provider_public_keys_for_avatar_by_username/{username}`

Gets a given avatar's public keys for all providers using the avatar's username.

**Path Parameters:**
- `username` (string): The Avatar's username

**Response:** `OASISResult<Dictionary<ProviderType, List<string>>>`

---

### 20. Get All Provider Public Keys for Avatar by Email
**GET** `/api/keys/get_all_provider_public_keys_for_avatar_by_email/{email}`

Gets a given avatar's public keys for all providers using the avatar's email.

**Path Parameters:**
- `email` (string): The Avatar's email

**Response:** `OASISResult<Dictionary<ProviderType, List<string>>>`

---

### 21. Get All Provider Private Keys for Avatar by ID
**GET** `/api/keys/get_all_provider_private_keys_for_avatar_by_id/{id}`

Gets a given avatar's private keys for all providers using the avatar's ID.

**Path Parameters:**
- `id` (Guid): The Avatar's ID

**Response:** `OASISResult<Dictionary<ProviderType, List<string>>>`

---

### 22. Get All Provider Private Keys for Avatar by Username
**GET** `/api/keys/get_all_provider_private_keys_for_avatar_by_username/{username}`

Gets a given avatar's private keys for all providers using the avatar's username.

**Path Parameters:**
- `username` (string): The Avatar's username

**Response:** `OASISResult<Dictionary<ProviderType, List<string>>>`

---

### 23. Get All Provider Unique Storage Keys for Avatar by ID
**GET** `/api/keys/get_all_provider_unique_storage_keys_for_avatar_by_id/{id}`

Gets a given avatar's unique storage keys for all providers using the avatar's ID.

**Path Parameters:**
- `id` (Guid): The Avatar's ID

**Response:** `OASISResult<Dictionary<ProviderType, string>>`

---

### 24. Get All Provider Unique Storage Keys for Avatar by Username
**GET** `/api/keys/get_all_provider_unique_storage_keys_for_avatar_by_username/{username}`

Gets a given avatar's unique storage keys for all providers using the avatar's username.

**Path Parameters:**
- `username` (string): The Avatar's username

**Response:** `OASISResult<Dictionary<ProviderType, string>>`

---

### 25. Get All Provider Unique Storage Keys for Avatar by Email
**GET** `/api/keys/get_all_provider_unique_storage_keys_for_avatar_by_email/{email}`

Gets a given avatar's unique storage keys for all providers using the avatar's email.

**Path Parameters:**
- `email` (string): The Avatar's email

**Response:** `OASISResult<Dictionary<ProviderType, string>>`

---

### 26. Get Avatar ID for Provider Unique Storage Key
**GET** `/api/keys/get_avatar_id_for_provider_unique_storage_key/{providerKey}`

Gets the avatar ID for a given unique storage key.

**Path Parameters:**
- `providerKey` (string): The provider unique storage key

**Response:** `OASISResult<Guid>`

---

### 27. Get Avatar Username for Provider Unique Storage Key
**GET** `/api/keys/get_avatar_username_for_provider_unique_storage_key/{providerKey}`

Gets the avatar username for a given unique storage key.

**Path Parameters:**
- `providerKey` (string): The provider unique storage key

**Response:** `OASISResult<string>`

---

### 28. Get Avatar Email for Provider Unique Storage Key
**GET** `/api/keys/get_avatar_email_for_provider_unique_storage_key/{providerKey}`

Gets the avatar email for a given unique storage key.

**Path Parameters:**
- `providerKey` (string): The provider unique storage key

**Response:** `OASISResult<string>`

---

### 29. Get Avatar for Provider Unique Storage Key
**GET** `/api/keys/get_avatar_for_provider_unique_storage_key/{providerKey}`

Gets the avatar for a given unique storage key.

**Path Parameters:**
- `providerKey` (string): The provider unique storage key

**Response:** `OASISResult<IAvatar>`

---

### 30. Get Avatar ID for Provider Public Key
**GET** `/api/keys/get_avatar_id_for_provider_public_key/{providerKey}`

Gets the avatar ID for a given public key.

**Path Parameters:**
- `providerKey` (string): The provider public key

**Response:** `OASISResult<Guid>`

---

### 31. Get Avatar Username for Provider Public Key
**GET** `/api/keys/get_avatar_username_for_provider_public_key/{providerKey}`

Gets the avatar username for a given public key.

**Path Parameters:**
- `providerKey` (string): The provider public key

**Response:** `OASISResult<string>`

---

### 32. Get Avatar Email for Provider Public Key
**GET** `/api/keys/get_avatar_email_for_provider_public_key/{providerKey}`

Gets the avatar email for a given public key.

**Path Parameters:**
- `providerKey` (string): The provider public key

**Response:** `OASISResult<string>`

---

### 33. Get Avatar for Provider Public Key
**GET** `/api/keys/get_avatar_for_provider_public_key/{providerKey}`

Gets the avatar for a given public key.

**Path Parameters:**
- `providerKey` (string): The provider public key

**Response:** `OASISResult<IAvatar>`

---

### 34. Generate Key Pair for Provider
**POST** `/api/keys/generate_keypair_for_provider/{providerType}`

Generates a new unique private/public keypair for a given provider type.

**Path Parameters:**
- `providerType` (ProviderType): The provider type

**Response:** `OASISResult<KeyPair>`

---

### 35. Generate Key Pair
**POST** `/api/keys/generate_keypair/{keyPrefix}`

Generates a new unique private/public keypair.

**Path Parameters:**
- `keyPrefix` (string): The key prefix

**Response:** `OASISResult<KeyPair>`

---

### 36. Get Private WIF
**POST** `/api/keys/get_private_wifi/{source}`

Gets the private WIF from a byte array source.

**Path Parameters:**
- `source` (byte[]): The source byte array

**Response:** `OASISResult<string>`

---

### 37. Get Public WIF
**POST** `/api/keys/get_public_wifi`

Gets the public WIF.

**Request Body:**
```json
{
  "publicKey": "byte[]",
  "prefix": "string"
}
```

**Response:** `OASISResult<string>`

---

### 38. Decode Private WIF
**POST** `/api/keys/decode_private_wif/{data}`

Decodes the private WIF.

**Path Parameters:**
- `data` (string): The WIF data to decode

**Response:** `OASISResult<byte[]>`

---

### 39. Base58 Check Decode
**POST** `/api/keys/base58_check_decode/{data}`

Decodes base58 check encoded data.

**Path Parameters:**
- `data` (string): The base58 check encoded data

**Response:** `OASISResult<byte[]>`

---

### 40. Encode Signature
**POST** `/api/keys/encode_signature/{source}`

Encodes a signature.

**Path Parameters:**
- `source` (byte[]): The signature source

**Response:** `OASISResult<string>`

---

## Data Models

### LinkProviderKeyToAvatarParams
```json
{
  "walletId": "guid",
  "providerKey": "string",
  "showPublicKey": "boolean",
  "showPrivateKey": "boolean",
  "avatarID": "string",
  "avatarUsername": "string",
  "avatarEmail": "string",
  "providerType": "string"
}
```

### ProviderKeyForAvatarParams
```json
{
  "avatarID": "string",
  "avatarUsername": "string",
  "avatarEmail": "string",
  "providerType": "string"
}
```

### WifParams
```json
{
  "publicKey": "byte[]",
  "prefix": "string"
}
```

### KeyPair
```json
{
  "privateKey": "string",
  "publicKey": "string"
}
```

---

## Enum Types

### ProviderType
The following are the valid values for the `ProviderType` enum:

- `None`
- `All`
- `Default`
- `SolanaOASIS`
- `ArbitrumOASIS`
- `EthereumOASIS`
- `PolygonOASIS`
- `EOSIOOASIS`
- `TelosOASIS`
- `SEEDSOASIS`
- `LoomOASIS`
- `TONOASIS`
- `StellarOASIS`
- `BlockStackOASIS`
- `HashgraphOASIS`
- `ElrondOASIS`
- `TRONOASIS`
- `CosmosBlockChainOASIS`
- `RootstockOASIS`
- `ChainLinkOASIS`
- `IPFSOASIS`
- `PinataOASIS`
- `HoloOASIS`
- `MongoDBOASIS`
- `Neo4jOASIS`
- `SQLLiteDBOASIS`
- `SQLServerDBOASIS`
- `OracleDBOASIS`
- `GoogleCloudOASIS`
- `AzureStorageOASIS`
- `AzureCosmosDBOASIS`
- `AWSOASIS`
- `UrbitOASIS`
- `ThreeFoldOASIS`
- `PLANOASIS`
- `HoloWebOASIS`
- `SOLIDOASIS`
- `ActivityPubOASIS`
- `ScuttlebuttOASIS`
- `LocalFileOASIS`

---

## Notes

- All endpoints require authentication via the `[Authorize]` attribute
- The controller uses the `OASISResult<T>` wrapper for all responses, which includes error handling and success status
- Some endpoints have commented-out implementations or TODO comments and are excluded from this documentation
- The `link_provider_private_key_to_avatar_by_email` endpoint is intentionally omitted due to security concerns mentioned in the code comments
- Several endpoints for getting private keys by email are commented out and excluded from this documentation
