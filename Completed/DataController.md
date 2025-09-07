# DataController API Documentation

## Overview
The DataController provides comprehensive data management functionality for the OASIS API, including operations for loading, saving, and deleting holons, files, and custom data. All endpoints require authorization.

**Base Route:** `/api/data`

## Endpoints

### 1. Load Holon

#### POST `/api/data/load-holon`
Loads a holon data object for the given ID with comprehensive configuration options.

**Request Body:**
```json
{
  "id": "guid",
  "loadChildren": true,
  "recursive": true,
  "maxChildDepth": 0,
  "continueOnError": true,
  "loadChildrenFromProvider": false,
  "childHolonType": "All",
  "version": 0,
  "providerType": "string",
  "setGlobally": false,
  "autoFailOverMode": "DEFAULT",
  "autoReplicationMode": "DEFAULT",
  "autoLoadBalanceMode": "DEFAULT",
  "autoFailOverProviders": "DEFAULT",
  "autoReplicationProviders": "DEFAULT",
  "autoLoadBalanceProviders": "DEFAULT",
  "waitForAutoReplicationResult": false,
  "showDetailedSettings": true
}
```

#### GET `/api/data/load-holon/{id}`
Loads a holon data object for the given ID with default settings.

**Parameters:**
- `id` (Guid): The ID of the holon to load

#### GET `/api/data/load-holon/{id}/{loadChildren}/{recursive}/{maxChildDepth}/{continueOnError}/{version}`
Loads a holon with basic configuration options.

**Parameters:**
- `id` (Guid): The ID of the holon to load
- `loadChildren` (bool): Load child holons (default: true)
- `recursive` (bool): Load children recursively (default: true)
- `maxChildDepth` (int): Maximum depth to load (default: 0 = infinite)
- `continueOnError` (bool): Continue on error (default: true)
- `version` (int): Version to load (default: 0 = latest)

#### GET `/api/data/load-holon/{id}/{loadChildren}/{recursive}/{maxChildDepth}/{continueOnError}/{version}/{providerType}/{setGlobally}`
Loads a holon with provider configuration.

**Parameters:**
- `id` (Guid): The ID of the holon to load
- `loadChildren` (bool): Load child holons (default: true)
- `recursive` (bool): Load children recursively (default: true)
- `maxChildDepth` (int): Maximum depth to load (default: 0 = infinite)
- `continueOnError` (bool): Continue on error (default: true)
- `version` (int): Version to load (default: 0 = latest)
- `providerType` (string): Provider to use (default: "Default")
- `setGlobally` (bool): Set provider globally (default: false)

#### GET `/api/data/load-holon/{id}/{loadChildren}/{recursive}/{maxChildDepth}/{continueOnError}/{version}/{providerType}/{setGlobally}/{autoReplicationMode}/{autoFailOverMode}/{autoLoadBalanceMode}/{autoReplicationProviders}/{autoFailOverProviders}/{autoLoadBalanceProviders}/{waitForAutoReplicationResult}/{showDetailedSettings}`
Loads a holon with full configuration options.

**Parameters:**
- `id` (Guid): The ID of the holon to load
- `loadChildren` (bool): Load child holons (default: true)
- `recursive` (bool): Load children recursively (default: true)
- `maxChildDepth` (int): Maximum depth to load (default: 0 = infinite)
- `continueOnError` (bool): Continue on error (default: true)
- `version` (int): Version to load (default: 0 = latest)
- `providerType` (string): Provider to use (default: "Default")
- `setGlobally` (bool): Set provider globally (default: false)
- `autoReplicationMode` (string): Auto-replication mode (default: "DEFAULT")
- `autoFailOverMode` (string): Auto-failover mode (default: "DEFAULT")
- `autoLoadBalanceMode` (string): Auto-load balance mode (default: "DEFAULT")
- `autoReplicationProviders` (string): Auto-replication providers (default: "DEFAULT")
- `autoFailOverProviders` (string): Auto-failover providers (default: "DEFAULT")
- `autoLoadBalanceProviders` (string): Auto-load balance providers (default: "DEFAULT")
- `waitForAutoReplicationResult` (bool): Wait for replication result (default: false)
- `showDetailedSettings` (bool): Show detailed settings (default: false)

### 2. Load All Holons

#### POST `/api/data/load-all-holons`
Loads all holons for the given HolonType with comprehensive configuration.

**Request Body:**
```json
{
  "holonType": "string",
  "loadChildren": true,
  "recursive": true,
  "maxChildDepth": 0,
  "continueOnError": true,
  "loadChildrenFromProvider": false,
  "childHolonType": "All",
  "version": 0,
  "providerType": "string",
  "setGlobally": false,
  "autoFailOverMode": "DEFAULT",
  "autoReplicationMode": "DEFAULT",
  "autoLoadBalanceMode": "DEFAULT",
  "autoFailOverProviders": "DEFAULT",
  "autoReplicationProviders": "DEFAULT",
  "autoLoadBalanceProviders": "DEFAULT",
  "waitForAutoReplicationResult": false,
  "showDetailedSettings": true
}
```

#### GET `/api/data/load-all-holons/{holonType}`
Loads all holons for the given HolonType with default settings.

**Parameters:**
- `holonType` (string): The type of holons to load (use "All" for all types)

#### GET `/api/data/load-all-holons/{holonType}/{loadChildren}/{recursive}/{maxChildDepth}/{continueOnError}/{version}`
Loads all holons with basic configuration.

**Parameters:**
- `holonType` (string): The type of holons to load
- `loadChildren` (bool): Load child holons (default: true)
- `recursive` (bool): Load children recursively (default: true)
- `maxChildDepth` (int): Maximum depth to load (default: 0 = infinite)
- `continueOnError` (bool): Continue on error (default: true)
- `version` (int): Version to load (default: 0 = latest)

#### GET `/api/data/load-all-holons/{holonType}/{loadChildren}/{recursive}/{maxChildDepth}/{continueOnError}/{version}/{providerType}/{setGlobally}`
Loads all holons with provider configuration.

**Parameters:**
- `holonType` (string): The type of holons to load
- `loadChildren` (bool): Load child holons (default: true)
- `recursive` (bool): Load children recursively (default: true)
- `maxChildDepth` (int): Maximum depth to load (default: 0 = infinite)
- `continueOnError` (bool): Continue on error (default: true)
- `version` (int): Version to load (default: 0 = latest)
- `providerType` (string): Provider to use (default: "Default")
- `setGlobally` (bool): Set provider globally (default: false)

#### GET `/api/data/load-all-holons/{holonType}/{loadChildren}/{recursive}/{maxChildDepth}/{continueOnError}/{version}/{providerType}/{setGlobally}/{autoReplicationMode}/{autoFailOverMode}/{autoLoadBalanceMode}/{autoReplicationProviders}/{autoFailOverProviders}/{autoLoadBalanceProviders}/{waitForAutoReplicationResult}/{showDetailedSettings}`
Loads all holons with full configuration.

**Parameters:**
- `holonType` (string): The type of holons to load
- `loadChildren` (bool): Load child holons (default: true)
- `recursive` (bool): Load children recursively (default: true)
- `maxChildDepth` (int): Maximum depth to load (default: 0 = infinite)
- `continueOnError` (bool): Continue on error (default: true)
- `version` (int): Version to load (default: 0 = latest)
- `providerType` (string): Provider to use (default: "Default")
- `setGlobally` (bool): Set provider globally (default: false)
- `autoReplicationMode` (string): Auto-replication mode (default: "DEFAULT")
- `autoFailOverMode` (string): Auto-failover mode (default: "DEFAULT")
- `autoLoadBalanceMode` (string): Auto-load balance mode (default: "DEFAULT")
- `autoReplicationProviders` (string): Auto-replication providers (default: "DEFAULT")
- `autoFailOverProviders` (string): Auto-failover providers (default: "DEFAULT")
- `autoLoadBalanceProviders` (string): Auto-load balance providers (default: "DEFAULT")
- `waitForAutoReplicationResult` (bool): Wait for replication result (default: false)
- `showDetailedSettings` (bool): Show detailed settings (default: false)

### 3. Load Holons for Parent

#### POST `/api/data/load-holons-for-parent`
Loads all holons for the given parent and HolonType with comprehensive configuration.

**Request Body:**
```json
{
  "id": "guid",
  "holonType": "string",
  "loadChildren": true,
  "recursive": true,
  "maxChildDepth": 0,
  "continueOnError": true,
  "loadChildrenFromProvider": false,
  "childHolonType": "All",
  "version": 0,
  "providerType": "string",
  "setGlobally": false,
  "autoFailOverMode": "DEFAULT",
  "autoReplicationMode": "DEFAULT",
  "autoLoadBalanceMode": "DEFAULT",
  "autoFailOverProviders": "DEFAULT",
  "autoReplicationProviders": "DEFAULT",
  "autoLoadBalanceProviders": "DEFAULT",
  "waitForAutoReplicationResult": false,
  "showDetailedSettings": true
}
```

#### GET `/api/data/load-holons-for-parent/{id}/{holonType}`
Loads all holons for the given parent and HolonType with default settings.

**Parameters:**
- `id` (Guid): The parent holon ID
- `holonType` (string): The type of holons to load

#### GET `/api/data/load-holons-for-parent/{id}/{holonType}/{loadChildren}/{recursive}/{maxChildDepth}/{continueOnError}/{version}`
Loads all holons for parent with basic configuration.

**Parameters:**
- `id` (Guid): The parent holon ID
- `holonType` (string): The type of holons to load
- `loadChildren` (bool): Load child holons (default: true)
- `recursive` (bool): Load children recursively (default: true)
- `maxChildDepth` (int): Maximum depth to load (default: 0 = infinite)
- `continueOnError` (bool): Continue on error (default: true)
- `version` (int): Version to load (default: 0 = latest)

#### GET `/api/data/load-holons-for-parent/{id}/{holonType}/{loadChildren}/{recursive}/{maxChildDepth}/{continueOnError}/{version}/{providerType}/{setGlobally}`
Loads all holons for parent with provider configuration.

**Parameters:**
- `id` (Guid): The parent holon ID
- `holonType` (string): The type of holons to load
- `loadChildren` (bool): Load child holons (default: true)
- `recursive` (bool): Load children recursively (default: true)
- `maxChildDepth` (int): Maximum depth to load (default: 0 = infinite)
- `continueOnError` (bool): Continue on error (default: true)
- `version` (int): Version to load (default: 0 = latest)
- `providerType` (string): Provider to use (default: "Default")
- `setGlobally` (bool): Set provider globally (default: false)

#### GET `/api/data/load-holons-for-parent/{id}/{holonType}/{loadChildren}/{recursive}/{maxChildDepth}/{continueOnError}/{version}/{providerType}/{setGlobally}/{autoReplicationMode}/{autoFailOverMode}/{autoLoadBalanceMode}/{autoReplicationProviders}/{autoFailOverProviders}/{autoLoadBalanceProviders}/{waitForAutoReplicationResult}/{showDetailedSettings}`
Loads all holons for parent with full configuration.

**Parameters:**
- `id` (Guid): The parent holon ID
- `holonType` (string): The type of holons to load
- `loadChildren` (bool): Load child holons (default: true)
- `recursive` (bool): Load children recursively (default: true)
- `maxChildDepth` (int): Maximum depth to load (default: 0 = infinite)
- `continueOnError` (bool): Continue on error (default: true)
- `version` (int): Version to load (default: 0 = latest)
- `providerType` (string): Provider to use (default: "Default")
- `setGlobally` (bool): Set provider globally (default: false)
- `autoReplicationMode` (string): Auto-replication mode (default: "DEFAULT")
- `autoFailOverMode` (string): Auto-failover mode (default: "DEFAULT")
- `autoLoadBalanceMode` (string): Auto-load balance mode (default: "DEFAULT")
- `autoReplicationProviders` (string): Auto-replication providers (default: "DEFAULT")
- `autoFailOverProviders` (string): Auto-failover providers (default: "DEFAULT")
- `autoLoadBalanceProviders` (string): Auto-load balance providers (default: "DEFAULT")
- `waitForAutoReplicationResult` (bool): Wait for replication result (default: false)
- `showDetailedSettings` (bool): Show detailed settings (default: true)

### 4. Save Holon

#### POST `/api/data/save-holon`
Saves a holon data object with comprehensive configuration.

**Request Body:**
```json
{
  "holon": {
    "id": "guid",
    "name": "string",
    "description": "string",
    "holonType": "string",
    "parentHolonId": "guid",
    "children": [],
    "metaData": {},
    "createdDate": "datetime",
    "modifiedDate": "datetime"
  },
  "saveChildren": true,
  "recursive": true,
  "maxChildDepth": 0,
  "continueOnError": true,
  "onChainProvider": "string",
  "offChainProvider": "string",
  "providerType": "string",
  "setGlobally": false,
  "autoFailOverMode": "DEFAULT",
  "autoReplicationMode": "DEFAULT",
  "autoLoadBalanceMode": "DEFAULT",
  "autoFailOverProviders": "DEFAULT",
  "autoReplicationProviders": "DEFAULT",
  "autoLoadBalanceProviders": "DEFAULT",
  "waitForAutoReplicationResult": false,
  "showDetailedSettings": true
}
```

#### POST `/api/data/save-holon/{holon}`
Saves a holon data object with default settings.

**Request Body:**
```json
{
  "id": "guid",
  "name": "string",
  "description": "string",
  "holonType": "string",
  "parentHolonId": "guid",
  "children": [],
  "metaData": {},
  "createdDate": "datetime",
  "modifiedDate": "datetime"
}
```

#### POST `/api/data/save-holon/{saveChildren}/{recursive}/{maxChildDepth}/{continueOnError}`
Saves a holon with basic configuration.

**Request Body:**
```json
{
  "id": "guid",
  "name": "string",
  "description": "string",
  "holonType": "string",
  "parentHolonId": "guid",
  "children": [],
  "metaData": {},
  "createdDate": "datetime",
  "modifiedDate": "datetime"
}
```

**Parameters:**
- `saveChildren` (bool): Save child holons (default: true)
- `recursive` (bool): Save children recursively (default: true)
- `maxChildDepth` (int): Maximum depth to save (default: 0 = infinite)
- `continueOnError` (bool): Continue on error (default: true)

#### POST `/api/data/save-holon/{saveChildren}/{recursive}/{maxChildDepth}/{continueOnError}/{providerType}/{setGlobally}`
Saves a holon with provider configuration.

**Request Body:**
```json
{
  "id": "guid",
  "name": "string",
  "description": "string",
  "holonType": "string",
  "parentHolonId": "guid",
  "children": [],
  "metaData": {},
  "createdDate": "datetime",
  "modifiedDate": "datetime"
}
```

**Parameters:**
- `saveChildren` (bool): Save child holons (default: true)
- `recursive` (bool): Save children recursively (default: true)
- `maxChildDepth` (int): Maximum depth to save (default: 0 = infinite)
- `continueOnError` (bool): Continue on error (default: true)
- `providerType` (string): Provider to use (default: "Default")
- `setGlobally` (bool): Set provider globally (default: false)

#### POST `/api/data/save-holon/{saveChildren}/{recursive}/{maxChildDepth}/{continueOnError}/{providerType}/{setGlobally}/{autoReplicationMode}/{autoFailOverMode}/{autoLoadBalanceMode}/{autoReplicationProviders}/{autoFailOverProviders}/{autoLoadBalanceProviders}/{waitForAutoReplicationResult}/{showDetailedSettings}`
Saves a holon with full configuration.

**Request Body:**
```json
{
  "id": "guid",
  "name": "string",
  "description": "string",
  "holonType": "string",
  "parentHolonId": "guid",
  "children": [],
  "metaData": {},
  "createdDate": "datetime",
  "modifiedDate": "datetime"
}
```

**Parameters:**
- `saveChildren` (bool): Save child holons (default: true)
- `recursive` (bool): Save children recursively (default: true)
- `maxChildDepth` (int): Maximum depth to save (default: 0 = infinite)
- `continueOnError` (bool): Continue on error (default: true)
- `providerType` (string): Provider to use (default: "Default")
- `setGlobally` (bool): Set provider globally (default: false)
- `autoReplicationMode` (string): Auto-replication mode (default: "DEFAULT")
- `autoFailOverMode` (string): Auto-failover mode (default: "DEFAULT")
- `autoLoadBalanceMode` (string): Auto-load balance mode (default: "DEFAULT")
- `autoReplicationProviders` (string): Auto-replication providers (default: "DEFAULT")
- `autoFailOverProviders` (string): Auto-failover providers (default: "DEFAULT")
- `autoLoadBalanceProviders` (string): Auto-load balance providers (default: "DEFAULT")
- `waitForAutoReplicationResult` (bool): Wait for replication result (default: false)
- `showDetailedSettings` (bool): Show detailed settings (default: false)

### 5. Save Holon Off-Chain

#### POST `/api/data/save-holon-off-chain`
Saves a holon data object (metadata) to the given off-chain provider and then links its hash to the on-chain provider.

**Request Body:**
```json
{
  "holon": {
    "id": "guid",
    "name": "string",
    "description": "string",
    "holonType": "string",
    "parentHolonId": "guid",
    "children": [],
    "metaData": {},
    "createdDate": "datetime",
    "modifiedDate": "datetime"
  },
  "saveChildren": true,
  "recursive": true,
  "maxChildDepth": 0,
  "continueOnError": true,
  "onChainProvider": "string",
  "offChainProvider": "string",
  "providerType": "string",
  "setGlobally": false,
  "autoFailOverMode": "DEFAULT",
  "autoReplicationMode": "DEFAULT",
  "autoLoadBalanceMode": "DEFAULT",
  "autoFailOverProviders": "DEFAULT",
  "autoReplicationProviders": "DEFAULT",
  "autoLoadBalanceProviders": "DEFAULT",
  "waitForAutoReplicationResult": false,
  "showDetailedSettings": true
}
```

**Note:** This endpoint returns "COMING SOON..." message.

### 6. Delete Holon

#### DELETE `/api/data/delete-holon`
Deletes a holon for the given ID with comprehensive configuration.

**Request Body:**
```json
{
  "id": "guid",
  "softDelete": true,
  "providerType": "string",
  "setGlobally": false,
  "autoFailOverMode": "DEFAULT",
  "autoReplicationMode": "DEFAULT",
  "autoLoadBalanceMode": "DEFAULT",
  "autoFailOverProviders": "DEFAULT",
  "autoReplicationProviders": "DEFAULT",
  "autoLoadBalanceProviders": "DEFAULT",
  "waitForAutoReplicationResult": false,
  "showDetailedSettings": true
}
```

#### DELETE `/api/data/delete-holon/{id}`
Deletes a holon for the given ID with default settings.

**Parameters:**
- `id` (Guid): The ID of the holon to delete

#### DELETE `/api/data/delete-holon/{id}/{softDelete}`
Deletes a holon with soft delete option.

**Parameters:**
- `id` (Guid): The ID of the holon to delete
- `softDelete` (bool): Soft delete flag (default: true)

#### DELETE `/api/data/delete-holon/{id}/{softDelete}/{providerType}/{setGlobally}`
Deletes a holon with provider configuration.

**Parameters:**
- `id` (Guid): The ID of the holon to delete
- `softDelete` (bool): Soft delete flag (default: true)
- `providerType` (string): Provider to use (default: "")
- `setGlobally` (bool): Set provider globally (default: false)

#### DELETE `/api/data/delete-holon/{id}/{softDelete}/{providerType}/{setGlobally}/{autoReplicationMode}/{autoFailOverMode}/{autoLoadBalanceMode}/{autoReplicationProviders}/{autoFailOverProviders}/{autoLoadBalanceProviders}/{waitForAutoReplicationResult}/{showDetailedSettings}`
Deletes a holon with full configuration.

**Parameters:**
- `id` (Guid): The ID of the holon to delete
- `softDelete` (bool): Soft delete flag (default: true)
- `providerType` (string): Provider to use (default: "")
- `setGlobally` (bool): Set provider globally (default: false)
- `autoReplicationMode` (string): Auto-replication mode (default: "DEFAULT")
- `autoFailOverMode` (string): Auto-failover mode (default: "DEFAULT")
- `autoLoadBalanceMode` (string): Auto-load balance mode (default: "DEFAULT")
- `autoReplicationProviders` (string): Auto-replication providers (default: "DEFAULT")
- `autoFailOverProviders` (string): Auto-failover providers (default: "DEFAULT")
- `autoLoadBalanceProviders` (string): Auto-load balance providers (default: "DEFAULT")
- `waitForAutoReplicationResult` (bool): Wait for replication result (default: false)
- `showDetailedSettings` (bool): Show detailed settings (default: false)

### 7. Save File

#### POST `/api/data/save-file`
Saves a file and returns the ID linked to the holon that it is stored in.

**Request Body:**
```json
{
  "data": "byte[]",
  "providerType": "string",
  "setGlobally": false,
  "autoFailOverMode": "DEFAULT",
  "autoReplicationMode": "DEFAULT",
  "autoLoadBalanceMode": "DEFAULT",
  "autoFailOverProviders": "DEFAULT",
  "autoReplicationProviders": "DEFAULT",
  "autoLoadBalanceProviders": "DEFAULT",
  "waitForAutoReplicationResult": false,
  "showDetailedSettings": true
}
```

#### GET `/api/data/save-file/{data}`
Saves a file with default settings.

**Parameters:**
- `data` (byte[]): The file data to save

#### GET `/api/data/save-file/{data}/{providerType}/{setGlobally}`
Saves a file with provider configuration.

**Parameters:**
- `data` (byte[]): The file data to save
- `providerType` (string): Provider to use (default: "")
- `setGlobally` (bool): Set provider globally (default: false)

#### GET `/api/data/save-file/{data}/{providerType}/{setGlobally}/{autoReplicationMode}/{autoFailOverMode}/{autoLoadBalanceMode}/{autoReplicationProviders}/{autoFailOverProviders}/{autoLoadBalanceProviders}/{waitForAutoReplicationResult}/{showDetailedSettings}`
Saves a file with full configuration.

**Parameters:**
- `data` (byte[]): The file data to save
- `providerType` (string): Provider to use (default: "")
- `setGlobally` (bool): Set provider globally (default: false)
- `autoReplicationMode` (string): Auto-replication mode (default: "DEFAULT")
- `autoFailOverMode` (string): Auto-failover mode (default: "DEFAULT")
- `autoLoadBalanceMode` (string): Auto-load balance mode (default: "DEFAULT")
- `autoReplicationProviders` (string): Auto-replication providers (default: "DEFAULT")
- `autoFailOverProviders` (string): Auto-failover providers (default: "DEFAULT")
- `autoLoadBalanceProviders` (string): Auto-load balance providers (default: "DEFAULT")
- `waitForAutoReplicationResult` (bool): Wait for replication result (default: false)
- `showDetailedSettings` (bool): Show detailed settings (default: false)

### 8. Load File

#### POST `/api/data/load-file`
Loads a file with the given ID.

**Request Body:**
```json
{
  "id": "guid",
  "providerType": "string",
  "setGlobally": false,
  "autoFailOverMode": "DEFAULT",
  "autoReplicationMode": "DEFAULT",
  "autoLoadBalanceMode": "DEFAULT",
  "autoFailOverProviders": "DEFAULT",
  "autoReplicationProviders": "DEFAULT",
  "autoLoadBalanceProviders": "DEFAULT",
  "waitForAutoReplicationResult": false,
  "showDetailedSettings": true
}
```

#### GET `/api/data/load-file/{id}`
Loads a file with default settings.

**Parameters:**
- `id` (Guid): The ID of the file to load

#### GET `/api/data/load-file/{id}/{providerType}/{setGlobally}`
Loads a file with provider configuration.

**Parameters:**
- `id` (Guid): The ID of the file to load
- `providerType` (string): Provider to use (default: "")
- `setGlobally` (bool): Set provider globally (default: false)

#### GET `/api/data/load-file/{id}/{providerType}/{setGlobally}/{autoReplicationMode}/{autoFailOverMode}/{autoLoadBalanceMode}/{autoReplicationProviders}/{autoFailOverProviders}/{autoLoadBalanceProviders}/{waitForAutoReplicationResult}/{showDetailedSettings}`
Loads a file with full configuration.

**Parameters:**
- `id` (Guid): The ID of the file to load
- `providerType` (string): Provider to use (default: "")
- `setGlobally` (bool): Set provider globally (default: false)
- `autoReplicationMode` (string): Auto-replication mode (default: "DEFAULT")
- `autoFailOverMode` (string): Auto-failover mode (default: "DEFAULT")
- `autoLoadBalanceMode` (string): Auto-load balance mode (default: "DEFAULT")
- `autoReplicationProviders` (string): Auto-replication providers (default: "DEFAULT")
- `autoFailOverProviders` (string): Auto-failover providers (default: "DEFAULT")
- `autoLoadBalanceProviders` (string): Auto-load balance providers (default: "DEFAULT")
- `waitForAutoReplicationResult` (bool): Wait for replication result (default: false)
- `showDetailedSettings` (bool): Show detailed settings (default: false)

### 9. Save Data

#### POST `/api/data/save-data`
Saves custom data with a given key to the current logged in avatar.

**Request Body:**
```json
{
  "key": "string",
  "value": "string",
  "providerType": "string",
  "setGlobally": false,
  "autoFailOverMode": "DEFAULT",
  "autoReplicationMode": "DEFAULT",
  "autoLoadBalanceMode": "DEFAULT",
  "autoFailOverProviders": "DEFAULT",
  "autoReplicationProviders": "DEFAULT",
  "autoLoadBalanceProviders": "DEFAULT",
  "waitForAutoReplicationResult": false,
  "showDetailedSettings": true
}
```

#### GET `/api/data/save-data/{key}/{value}`
Saves custom data with default settings.

**Parameters:**
- `key` (string): The key for the data
- `value` (string): The value for the data

#### GET `/api/data/save-data/{key}/{value}/{providerType}/{setGlobally}`
Saves custom data with provider configuration.

**Parameters:**
- `key` (string): The key for the data
- `value` (string): The value for the data
- `providerType` (string): Provider to use (default: "")
- `setGlobally` (bool): Set provider globally (default: false)

#### GET `/api/data/save-data/{key}/{value}/{providerType}/{setGlobally}/{autoReplicationMode}/{autoFailOverMode}/{autoLoadBalanceMode}/{autoReplicationProviders}/{autoFailOverProviders}/{autoLoadBalanceProviders}/{waitForAutoReplicationResult}/{showDetailedSettings}`
Saves custom data with full configuration.

**Parameters:**
- `key` (string): The key for the data
- `value` (string): The value for the data
- `providerType` (string): Provider to use (default: "")
- `setGlobally` (bool): Set provider globally (default: false)
- `autoReplicationMode` (string): Auto-replication mode (default: "DEFAULT")
- `autoFailOverMode` (string): Auto-failover mode (default: "DEFAULT")
- `autoLoadBalanceMode` (string): Auto-load balance mode (default: "DEFAULT")
- `autoReplicationProviders` (string): Auto-replication providers (default: "DEFAULT")
- `autoFailOverProviders` (string): Auto-failover providers (default: "DEFAULT")
- `autoLoadBalanceProviders` (string): Auto-load balance providers (default: "DEFAULT")
- `waitForAutoReplicationResult` (bool): Wait for replication result (default: false)
- `showDetailedSettings` (bool): Show detailed settings (default: false)

### 10. Load Data

#### POST `/api/data/load-data`
Loads custom data with the given key from the current logged in avatar.

**Request Body:**
```json
{
  "key": "string",
  "providerType": "string",
  "setGlobally": false,
  "autoFailOverMode": "DEFAULT",
  "autoReplicationMode": "DEFAULT",
  "autoLoadBalanceMode": "DEFAULT",
  "autoFailOverProviders": "DEFAULT",
  "autoReplicationProviders": "DEFAULT",
  "autoLoadBalanceProviders": "DEFAULT",
  "waitForAutoReplicationResult": false,
  "showDetailedSettings": true
}
```

#### GET `/api/data/load-data/{key}`
Loads custom data with default settings.

**Parameters:**
- `key` (string): The key for the data

#### GET `/api/data/load-data/{key}/{providerType}/{setGlobally}`
Loads custom data with provider configuration.

**Parameters:**
- `key` (string): The key for the data
- `providerType` (string): Provider to use (default: "")
- `setGlobally` (bool): Set provider globally (default: false)

#### GET `/api/data/load-data/{key}/{providerType}/{setGlobally}/{autoReplicationMode}/{autoFailOverMode}/{autoLoadBalanceMode}/{autoReplicationProviders}/{autoFailOverProviders}/{autoLoadBalanceProviders}/{waitForAutoReplicationResult}/{showDetailedSettings}`
Loads custom data with full configuration.

**Parameters:**
- `key` (string): The key for the data
- `providerType` (string): Provider to use (default: "")
- `setGlobally` (bool): Set provider globally (default: false)
- `autoReplicationMode` (string): Auto-replication mode (default: "DEFAULT")
- `autoFailOverMode` (string): Auto-failover mode (default: "DEFAULT")
- `autoLoadBalanceMode` (string): Auto-load balance mode (default: "DEFAULT")
- `autoReplicationProviders` (string): Auto-replication providers (default: "DEFAULT")
- `autoFailOverProviders` (string): Auto-failover providers (default: "DEFAULT")
- `autoLoadBalanceProviders` (string): Auto-load balance providers (default: "DEFAULT")
- `waitForAutoReplicationResult` (bool): Wait for replication result (default: false)
- `showDetailedSettings` (bool): Show detailed settings (default: false)

## Enum Types

### HolonType
The HolonType enum defines the types of holons that can be used in the OASIS API:

```csharp
public enum HolonType
{
    Default,
    All,
    Avatar,
    AvatarDetail,
    Mission,
    Chapter,
    Quest,
    InventoryItem,
    Park,
    Building,
    Restaurant,
    Cafe,
    TrainStation,
    UndergroundStation,
    BusStation,
    STARCelestialBody,
    CelestialBodyMetaDataDNA,
    STARCelestialSpace,
    GreatGrandSuperStar,
    GrandSuperStar,
    SuperStar,
    Star,
    Planet,
    Moon,
    Asteroid,
    Comet,
    Meteroid,
    Nebula,
    Zome,
    ZomeMetaDataDNA,
    STARZome,
    Holon,
    STARHolon,
    HolonMetaDataDNA,
    Omniverse,
    SuperVerse,
    Multiverse,
    Universe,
    GalaxyCluster,
    Galaxy,
    SolarSystem,
    Dimension,
    WormHole,
    BlackHole,
    Portal,
    StarGate,
    SpaceTimeDistortion,
    SpaceTimeAbnormally,
    TemporalRift,
    StarDust,
    CosmicWave,
    CosmicRay,
    GravitationalWave,
    NFT,
    STARNFT,
    GeoNFT,
    STARGeoNFT,
    GeoHotSpot,
    STARNETHolon,
    OAPP,
    OAPPTemplate,
    Runtime,
    Library,
    Plugin,
    DownloadedSTARNETHolon,
    DownloadedOAPP,
    DownloadedOAPPTemplate,
    DownloadedRuntime,
    DownloadedLibrary,
    DownloadedChapter,
    DownloadedMission,
    DownloadedQuest,
    DownloadedNFT,
    DownloadedGeoNFT,
    DownloadedGeoHotSpot,
    DownloadedInventoryItem,
    DownloadedCelestialSpace,
    DownloadedCelestialBody,
    DownloadedCelestialBodyMetaDataDNA,
    DownloadedHolon,
    DownloadedHolonMetaDataDNA,
    DownloadedZome,
    DownloadedZomeMetaDataDNA,
    DownloadedPlugin,
    InstalledSTARNETHolon,
    InstalledOAPP,
    InstalledOAPPTemplate,
    InstalledRuntime,
    InstalledLibrary,
    InstalledChapter,
    InstalledMission,
    InstalledQuest,
    InstalledNFT,
    InstalledGeoNFT,
    InstalledGeoHotSpot,
    InstalledInventoryItem,
    InstalledCelestialSpace,
    InstalledCelestialBody,
    InstalledCelestialBodyMetaDataDNA,
    InstalledHolon,
    InstalledHolonMetaDataDNA,
    InstalledZome,
    InstalledZomeMetaDataDNA,
    InstalledPlugin,
    None
}
```

## Request Model Properties

### OASISRequest (Base Class)
```json
{
  "providerType": "string",
  "setGlobally": false,
  "autoFailOverMode": "default",
  "autoReplicationMode": "default",
  "autoLoadBalanceMode": "default",
  "autoFailOverProviders": "string",
  "autoReplicationProviders": "string",
  "autoLoadBalanceProviders": "string",
  "waitForAutoReplicationResult": false,
  "showDetailedSettings": true
}
```

### BaseHolonRequest (Inherits from OASISRequest)
```json
{
  "recursive": true,
  "maxChildDepth": 0,
  "continueOnError": true,
  "loadChildrenFromProvider": false,
  "childHolonType": "All",
  "version": 0
}
```

### BaseLoadHolonRequest (Inherits from BaseHolonRequest)
```json
{
  "loadChildren": true
}
```

## Notes

1. **Authorization**: All endpoints require authorization via the `[Authorize]` attribute.

2. **Provider Configuration**: Most endpoints support provider configuration through various parameters:
   - `providerType`: Specifies which provider to use
   - `setGlobally`: Whether to set the provider globally for future requests
   - Auto-failover, auto-replication, and auto-load balancing modes

3. **Holon Hierarchy**: The API supports hierarchical holon structures with parent-child relationships and recursive operations.

4. **File Operations**: File operations work with byte arrays and return GUIDs that link to holons storing the file data.

5. **Custom Data**: Custom data operations allow storing key-value pairs associated with the current logged-in avatar.

6. **Soft Delete**: Delete operations support soft delete, allowing for potential recovery of deleted holons.

7. **Versioning**: Holon operations support versioning, with version 0 representing the latest version.

8. **Error Handling**: Most operations support `continueOnError` flags to handle partial failures gracefully.
