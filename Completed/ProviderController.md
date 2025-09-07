# ProviderController API Documentation

## Overview
The ProviderController manages OASIS providers including storage, network, and renderer providers. It handles provider registration, activation, configuration, and various provider management operations.

**Base Route:** `/api/provider`

## Authentication
Most endpoints require authorization. Some endpoints require Wizard-level authorization as indicated.

---

## GET Endpoints

### Get Current Storage Provider
**Endpoint:** `GET /api/provider/get-current-storage-provider`

**Authorization:** Wizard required

**Description:** Gets the current active storage provider.

**Response:**
```json
{
  "result": {
    "providerName": "string",
    "providerDescription": "string",
    "providerCategory": {
      "value": "Storage",
      "name": "Storage"
    },
    "providerType": {
      "value": "MongoDBOASIS",
      "name": "MongoDBOASIS"
    },
    "isProviderActivated": true
  },
  "isError": false,
  "message": "string",
  "resultsCount": 1
}
```

### Get Current Storage Provider Type
**Endpoint:** `GET /api/provider/get-current-storage-provider-type`

**Description:** Gets the current active storage provider type.

**Response:**
```json
{
  "result": {
    "value": "MongoDBOASIS",
    "name": "MongoDBOASIS"
  },
  "isError": false,
  "message": "string",
  "resultsCount": 1
}
```

### Get All Registered Providers
**Endpoint:** `GET /api/provider/get-all-registered-providers`

**Description:** Get all registered providers.

**Response:**
```json
{
  "result": [
    {
      "providerName": "string",
      "providerDescription": "string",
      "providerCategory": {
        "value": "Storage",
        "name": "Storage"
      },
      "providerType": {
        "value": "MongoDBOASIS",
        "name": "MongoDBOASIS"
      },
      "isProviderActivated": true
    }
  ],
  "isError": false,
  "message": "string",
  "resultsCount": 1
}
```

### Get All Registered Provider Types
**Endpoint:** `GET /api/provider/get-all-registered-provider-types`

**Description:** Get all registered provider types.

**Response:**
```json
{
  "result": [
    {
      "value": "MongoDBOASIS",
      "name": "MongoDBOASIS"
    },
    {
      "value": "EthereumOASIS",
      "name": "EthereumOASIS"
    }
  ],
  "isError": false,
  "message": "string",
  "resultsCount": 2
}
```

### Get All Registered Providers for Category
**Endpoint:** `GET /api/provider/get-all-registered-providers-for-category/{category}`

**Description:** Get all registered storage providers for a given category.

**Parameters:**
- `category` (path): Provider category

**ProviderCategory Enum Values:**
- `None`
- `Storage`
- `StorageLocal`
- `Network`
- `StorageAndNetwork`
- `StorageLocalAndNetwork`
- `SmartContract`
- `NFT`
- `Application`
- `Renderer`

**Response:**
```json
{
  "result": [
    {
      "providerName": "string",
      "providerDescription": "string",
      "providerCategory": {
        "value": "Storage",
        "name": "Storage"
      },
      "providerType": {
        "value": "MongoDBOASIS",
        "name": "MongoDBOASIS"
      },
      "isProviderActivated": true
    }
  ],
  "isError": false,
  "message": "string",
  "resultsCount": 1
}
```

### Get All Registered Storage Providers
**Endpoint:** `GET /api/provider/get-all-registered-storage-providers`

**Description:** Get all registered storage providers.

**Response:**
```json
{
  "result": [
    {
      "providerName": "string",
      "providerDescription": "string",
      "providerCategory": {
        "value": "Storage",
        "name": "Storage"
      },
      "providerType": {
        "value": "MongoDBOASIS",
        "name": "MongoDBOASIS"
      },
      "isProviderActivated": true
    }
  ],
  "isError": false,
  "message": "string",
  "resultsCount": 1
}
```

### Get All Registered Network Providers
**Endpoint:** `GET /api/provider/get-all-registered-network-providers`

**Description:** Get all registered network providers.

**Response:**
```json
{
  "result": [
    {
      "providerName": "string",
      "providerDescription": "string",
      "providerCategory": {
        "value": "Network",
        "name": "Network"
      },
      "providerType": {
        "value": "EthereumOASIS",
        "name": "EthereumOASIS"
      },
      "isProviderActivated": true
    }
  ],
  "isError": false,
  "message": "string",
  "resultsCount": 1
}
```

### Get All Registered Renderer Providers
**Endpoint:** `GET /api/provider/get-all-registered-renderer-providers`

**Description:** Get all registered renderer providers.

**Response:**
```json
{
  "result": [
    {
      "providerName": "string",
      "providerDescription": "string",
      "providerCategory": {
        "value": "Renderer",
        "name": "Renderer"
      },
      "providerType": {
        "value": "WRLD3DOASIS",
        "name": "WRLD3DOASIS"
      },
      "isProviderActivated": true
    }
  ],
  "isError": false,
  "message": "string",
  "resultsCount": 1
}
```

### Get Registered Provider
**Endpoint:** `GET /api/provider/get-registered-provider/{providerType}`

**Description:** Gets the provider for the given providerType. The provider must already be registered.

**Parameters:**
- `providerType` (path): Provider type

**ProviderType Enum Values:**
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

**Response:**
```json
{
  "result": {
    "providerName": "string",
    "providerDescription": "string",
    "providerCategory": {
      "value": "Storage",
      "name": "Storage"
    },
    "providerType": {
      "value": "MongoDBOASIS",
      "name": "MongoDBOASIS"
    },
    "isProviderActivated": true
  },
  "isError": false,
  "message": "string",
  "resultsCount": 1
}
```

### Is Provider Registered
**Endpoint:** `GET /api/provider/is-provider-registered/{providerType}`

**Description:** Return true if the given provider has been registered, false if it has not.

**Parameters:**
- `providerType` (path): Provider type

**Response:**
```json
{
  "result": true,
  "isError": false,
  "message": "string",
  "resultsCount": 1
}
```

### Get Providers That Are Auto Replicating
**Endpoint:** `GET /api/provider/get-providers-that-are-auto-replicating`

**Description:** Gets the list of providers that are auto-replicating.

**Response:**
```json
{
  "result": [
    {
      "value": "MongoDBOASIS",
      "name": "MongoDBOASIS"
    },
    {
      "value": "EthereumOASIS",
      "name": "EthereumOASIS"
    }
  ],
  "isError": false,
  "message": "string",
  "resultsCount": 2
}
```

### Get Providers That Have Auto Fail Over Enabled
**Endpoint:** `GET /api/provider/get-providers-that-have-auto-fail-over-enabled`

**Description:** Gets the list of providers that have auto-failover enabled.

**Response:**
```json
{
  "result": [
    {
      "value": "MongoDBOASIS",
      "name": "MongoDBOASIS"
    },
    {
      "value": "EthereumOASIS",
      "name": "EthereumOASIS"
    }
  ],
  "isError": false,
  "message": "string",
  "resultsCount": 2
}
```

### Get Providers That Have Auto Load Balance Enabled
**Endpoint:** `GET /api/provider/get-providers-that-have-auto-load-balance-enabled`

**Description:** Gets the list of providers that have auto-load balance enabled.

**Response:**
```json
{
  "result": [
    {
      "value": "MongoDBOASIS",
      "name": "MongoDBOASIS"
    },
    {
      "value": "EthereumOASIS",
      "name": "EthereumOASIS"
    }
  ],
  "isError": false,
  "message": "string",
  "resultsCount": 2
}
```

---

## POST Endpoints

### Register Provider
**Endpoint:** `POST /api/provider/register-provider/{provider}`

**Description:** Register the given provider.

**Request Body:**
```json
{
  "providerName": "string",
  "providerDescription": "string",
  "providerCategory": {
    "value": "Storage",
    "name": "Storage"
  },
  "providerType": {
    "value": "MongoDBOASIS",
    "name": "MongoDBOASIS"
  },
  "isProviderActivated": true
}
```

**Response:**
```json
{
  "result": true,
  "isError": false,
  "message": "string",
  "resultsCount": 1
}
```

### Register Provider Type
**Endpoint:** `POST /api/provider/register-provider-type/{providerType}`

**Description:** Register the given provider type.

**Parameters:**
- `providerType` (path): Provider type

**Response:**
```json
{
  "result": true,
  "isError": false,
  "message": "string",
  "resultsCount": 1
}
```

### Register Providers
**Endpoint:** `POST /api/provider/register-providers/{providers}`

**Description:** Register the given providers.

**Request Body:**
```json
[
  {
    "providerName": "string",
    "providerDescription": "string",
    "providerCategory": {
      "value": "Storage",
      "name": "Storage"
    },
    "providerType": {
      "value": "MongoDBOASIS",
      "name": "MongoDBOASIS"
    },
    "isProviderActivated": true
  },
  {
    "providerName": "string",
    "providerDescription": "string",
    "providerCategory": {
      "value": "Network",
      "name": "Network"
    },
    "providerType": {
      "value": "EthereumOASIS",
      "name": "EthereumOASIS"
    },
    "isProviderActivated": true
  }
]
```

**Response:**
```json
{
  "result": true,
  "isError": false,
  "message": "string",
  "resultsCount": 1
}
```

### Register Provider Types
**Endpoint:** `POST /api/provider/register-provider-types/{providerTypes}`

**Description:** Register the given provider types.

**Parameters:**
- `providerTypes` (path): Comma-separated list of provider types (e.g., "MongoDBOASIS,EthereumOASIS")

**Response:**
```json
{
  "result": [
    {
      "providerName": "string",
      "providerDescription": "string",
      "providerCategory": {
        "value": "Storage",
        "name": "Storage"
      },
      "providerType": {
        "value": "MongoDBOASIS",
        "name": "MongoDBOASIS"
      },
      "isProviderActivated": true
    }
  ],
  "isError": false,
  "message": "string",
  "resultsCount": 1
}
```

### Unregister Provider
**Endpoint:** `POST /api/provider/unregister-provider/{provider}`

**Description:** Unregister the given provider.

**Request Body:**
```json
{
  "providerName": "string",
  "providerDescription": "string",
  "providerCategory": {
    "value": "Storage",
    "name": "Storage"
  },
  "providerType": {
    "value": "MongoDBOASIS",
    "name": "MongoDBOASIS"
  },
  "isProviderActivated": true
}
```

**Response:**
```json
{
  "result": true,
  "isError": false,
  "message": "string",
  "resultsCount": 1
}
```

### Unregister Provider Type
**Endpoint:** `POST /api/provider/unregister-provider-type/{providerType}`

**Description:** Unregister the given provider.

**Parameters:**
- `providerType` (path): Provider type

**Response:**
```json
{
  "result": true,
  "isError": false,
  "message": "string",
  "resultsCount": 1
}
```

### Unregister Provider Types
**Endpoint:** `POST /api/provider/unregister-provider-types/{providerTypes}`

**Description:** Unregisters the list of providers passed in.

**Parameters:**
- `providerTypes` (path): Comma-separated list of provider types (e.g., "MongoDBOASIS,EthereumOASIS")

**Response:**
```json
{
  "result": true,
  "isError": false,
  "message": "string",
  "resultsCount": 1
}
```

### Unregister Providers
**Endpoint:** `POST /api/provider/unregister-providers/{providers}`

**Description:** Unregisters the list of providers passed in.

**Request Body:**
```json
[
  {
    "providerName": "string",
    "providerDescription": "string",
    "providerCategory": {
      "value": "Storage",
      "name": "Storage"
    },
    "providerType": {
      "value": "MongoDBOASIS",
      "name": "MongoDBOASIS"
    },
    "isProviderActivated": true
  }
]
```

**Response:**
```json
{
  "result": true,
  "isError": false,
  "message": "string",
  "resultsCount": 1
}
```

### Set and Activate Current Storage Provider
**Endpoint:** `POST /api/provider/set-and-activate-current-storage-provider/{providerType}/{setGlobally}`

**Description:** Set and activate the current storage provider. If the setGlobally flag is false then this will only apply to the next request made before reverting back to the default provider. If this is set to true then it will permanently switch to the new provider for all future requests.

**Parameters:**
- `providerType` (path): Provider type
- `setGlobally` (path): Boolean flag to set globally

**Response:**
```json
{
  "result": true,
  "isError": false,
  "message": "string",
  "resultsCount": 1
}
```

### Activate Provider
**Endpoint:** `POST /api/provider/activate-provider/{providerType}`

**Description:** Activate the given provider.

**Parameters:**
- `providerType` (path): Provider type

**Response:**
```json
{
  "result": true,
  "isError": false,
  "message": "string",
  "resultsCount": 1
}
```

### Deactivate Provider
**Endpoint:** `POST /api/provider/deactivate-provider/{providerType}`

**Description:** Deactivate the given provider.

**Parameters:**
- `providerType` (path): Provider type

**Response:**
```json
{
  "result": true,
  "isError": false,
  "message": "string",
  "resultsCount": 1
}
```

### Set Auto Replicate for All Providers
**Endpoint:** `POST /api/provider/set-auto-replicate-for-all-providers/{autoReplicate}`

**Description:** Enable/disable auto-replication between providers. If this is set to true then the OASIS will automatically replicate all data including the user's avatar to all available providers.

**Parameters:**
- `autoReplicate` (path): Boolean flag to enable/disable auto-replication

**Response:**
```json
{
  "result": true,
  "isError": false,
  "message": "string",
  "resultsCount": 1
}
```

### Set Auto Replicate for List of Providers
**Endpoint:** `POST /api/provider/set-auto-replicate-for-list-of-providers/{autoReplicate}/{providerTypes}`

**Description:** Enable/disable auto-replication between providers. If this is set to true then the OASIS will automatically replicate all data including the user's avatar to the list of providers passed in. The OASIS will continue to replicate to the given providers until this method is called again passing in false along with a list of providers to disable auto-replication. NOTE: If a provider is in the list of providers to auto-replicate but is missing from the list when false is passed in, then it will continue to auto-replicate.

**Parameters:**
- `autoReplicate` (path): Boolean flag to enable/disable auto-replication
- `providerTypes` (path): Comma-separated list of provider types

**Response:**
```json
{
  "result": true,
  "isError": false,
  "message": "string",
  "resultsCount": 1
}
```

### Set Auto Fail Over for All Providers
**Endpoint:** `POST /api/provider/set-auto-fail-over-for-all-providers/{addToFailOverList}`

**Description:** Enable/disable auto-failover for all providers. If this is set to true then the OASIS will automatically switch to the next provider if the current one fails. If load balancing is switched on then it will automatically switch to the next fastest provider.

**Parameters:**
- `addToFailOverList` (path): Boolean flag to add to failover list

**Response:**
```json
{
  "result": true,
  "isError": false,
  "message": "string",
  "resultsCount": 1
}
```

### Set Auto Fail Over for List of Providers
**Endpoint:** `POST /api/provider/set-auto-fail-over-for-list-of-providers/{addToFailOverList}/{providerTypes}`

**Description:** Enable/disable auto-failover for providers. If this is set to true then the OASIS will automatically switch to the next provider in the list of providers passed in if the current one fails. If load balancing is switched on then it will automatically switch to the next fastest provider. The OASIS will continue to auto-fail over to the next provider in the list until this method is called again passing in false along with a list of providers to disable auto-failover. NOTE: If a provider is in the list of providers to auto-failover but is missing from the list when false is passed in, then it will continue to auto-failover.

**Parameters:**
- `addToFailOverList` (path): Boolean flag to add to failover list
- `providerTypes` (path): Comma-separated list of provider types

**Response:**
```json
{
  "result": true,
  "isError": false,
  "message": "string",
  "resultsCount": 1
}
```

### Set Auto Load Balance for All Providers
**Endpoint:** `POST /api/provider/set-auto-load-balance-for-all-providers/{addToLoadBalanceList}`

**Description:** Enable/disable auto-load balance for all providers. If this is set to true then the OASIS will automatically switch to the fastest provider within the ONODE's neighbourhood. This effectively load balances the entire internet.

**Parameters:**
- `addToLoadBalanceList` (path): Boolean flag to add to load balance list

**Response:**
```json
{
  "result": true,
  "isError": false,
  "message": "string",
  "resultsCount": 1
}
```

### Set Auto Load Balance for List of Providers
**Endpoint:** `POST /api/provider/set-auto-load-balance-for-list-of-providers/{addToLoadBalanceList}/{providerTypes}`

**Description:** Enable/disable auto-load balance for providers. If this is set to true then the OASIS will automatically switch to the fastest provider within the ONODE's neighbourhood. This effectively load balances the entire internet. The OASIS will continue to auto-load balance over providers in the list until this method is called again passing in false along with a list of providers to disable auto-loadbalance. NOTE: If a provider is in the list of providers to auto-loadbalance but is missing from the list when false is passed in, then it will continue to auto-loadbalance.

**Parameters:**
- `addToLoadBalanceList` (path): Boolean flag to add to load balance list
- `providerTypes` (path): Comma-separated list of provider types

**Response:**
```json
{
  "result": true,
  "isError": false,
  "message": "string",
  "resultsCount": 1
}
```

### Set Provider Config
**Endpoint:** `POST /api/provider/set-provider-config/{providerType}/{connectionString}`

**Authorization:** Wizard required

**Description:** Override a provider's config such as connection string, etc. Currently only supports MongoDBOASIS provider.

**Parameters:**
- `providerType` (path): Provider type
- `connectionString` (path): Connection string for the provider

**Response:**
```json
{
  "result": true,
  "isError": false,
  "message": "string",
  "resultsCount": 1
}
```

---

## Data Types

### OASISResult<T>
Standard response wrapper for all API endpoints:
```json
{
  "result": "T",
  "isError": false,
  "isWarning": false,
  "message": "string",
  "detailedMessage": "string",
  "resultsCount": 0,
  "errorCount": 0,
  "warningCount": 0,
  "savedCount": 0,
  "loadedCount": 0,
  "deletedCount": 0,
  "hasAnyHolonsChanged": false,
  "innerMessages": ["string"],
  "stackTraces": ["string"],
  "metaData": {
    "key": "value"
  },
  "errorCode": "string",
  "isSaved": false,
  "isLoaded": false,
  "isDeleted": false
}
```

### EnumValue<T>
Wrapper for enum values:
```json
{
  "value": "EnumValue",
  "name": "string"
}
```

### IOASISProvider
Provider interface structure:
```json
{
  "providerName": "string",
  "providerDescription": "string",
  "providerCategory": {
    "value": "ProviderCategory",
    "name": "string"
  },
  "providerType": {
    "value": "ProviderType",
    "name": "string"
  },
  "isProviderActivated": true
}
```

### IOASISStorageProvider
Extends IOASISProvider with additional storage-specific methods and properties. Inherits all properties from IOASISProvider.

---

## Notes

- All endpoints return an `OASISResult<T>` wrapper
- Boolean path parameters should be passed as "true" or "false" strings
- Comma-separated provider types should not contain spaces
- Wizard authorization is required for sensitive operations like getting current storage provider and setting provider config
- The `SetProviderConfig` endpoint currently only supports MongoDBOASIS provider configuration
- Auto-replication, failover, and load balancing features provide high availability and performance optimization
