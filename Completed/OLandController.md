# OLand Controller API Documentation

## Overview
The OLand Controller provides endpoints for managing OLand (virtual land) operations including purchasing, loading, saving, updating, and deleting OLand units.

**Base URL:** `/api/OLand`

**Authentication:** All endpoints require authorization. Some endpoints require Wizard-level authorization.

---

## Endpoints

### 1. Get OLand Price
**GET** `/api/OLand/get-oland-price`

**Description:** Retrieves the price for purchasing a specified number of OLand units with an optional coupon code.

**Authorization:** Required

**Query Parameters:**
- `count` (int, required): Number of OLand units to price
- `couponCode` (string, required): Coupon code for discount

**Response:** `OASISResult<int>`
- Returns the calculated price for the specified number of OLand units

---

### 2. Purchase OLand
**POST** `/api/OLand/purchase-oland`

**Description:** Purchases OLand units for an avatar.

**Authorization:** Required

**Request Body:** `PurchaseOlandRequest`

```json
{
  "olandIds": ["guid1", "guid2"],
  "avatarId": "guid",
  "avatarUsername": "string",
  "tiles": "string",
  "walletAddress": "string",
  "providerType": 0
}
```

**Request Body Properties:**
- `olandIds` (List<Guid>): List of OLand IDs to purchase
- `avatarId` (Guid): ID of the avatar making the purchase
- `avatarUsername` (string): Username of the avatar
- `tiles` (string): Tile information
- `walletAddress` (string): Wallet address for the transaction
- `providerType` (ProviderType): Provider type for the transaction

**Response:** `OASISResult<PurchaseOlandResponse>`

```json
{
  "transactionHash": "string",
  "olandIds": ["guid1", "guid2"],
  "oLandPurchaseId": "guid"
}
```

**Response Properties:**
- `transactionHash` (string): Hash of the blockchain transaction
- `olandIds` (List<Guid>): List of purchased OLand IDs
- `oLandPurchaseId` (Guid): ID of the OLand purchase record

---

### 3. Load All OLand Units
**GET** `/api/OLand/load-all-olands`

**Description:** Retrieves all OLand units in the system.

**Authorization:** Required

**Response:** `OASISResult<IEnumerable<IOLand>>`

**Response Properties:** Array of OLand objects with the following structure:
- `id` (Guid): Unique identifier of the OLand unit
- `price` (decimal): Price of the OLand unit
- `discount` (decimal): Discount applied to the OLand unit
- `olandsCount` (int): Number of OLand units
- `topSize` (decimal): Top size dimension
- `rightSize` (decimal): Right size dimension
- `unitOfMeasure` (string): Unit of measurement
- `isRemoved` (bool): Whether the OLand unit is removed
- `previousId` (Guid): ID of the previous version

---

### 4. Load Single OLand Unit
**GET** `/api/OLand/load-oland/{olandId}`

**Description:** Retrieves a specific OLand unit by its ID.

**Authorization:** Required

**Path Parameters:**
- `olandId` (Guid, required): Unique identifier of the OLand unit

**Response:** `OASISResult<IOLand>`

**Response Properties:** OLand object with the same structure as described in "Load All OLand Units"

---

### 5. Delete OLand Unit
**POST** `/api/OLand/delete-oland/{olandId}`

**Description:** Deletes a specific OLand unit. This operation is restricted to Wizard-level users.

**Authorization:** Required (Wizard level only)

**Path Parameters:**
- `olandId` (Guid, required): Unique identifier of the OLand unit to delete

**Request Body:** 
- `avatarId` (Guid, required): ID of the avatar performing the deletion

**Response:** `OASISResult<IHolon>`
- Returns the deleted holon object

---

### 6. Save OLand Unit
**POST** `/api/OLand/save-oland`

**Description:** Creates a new OLand unit. This operation is restricted to Wizard-level users.

**Authorization:** Required (Wizard level only)

**Request Body:** `IOLand`

```json
{
  "id": "guid",
  "price": 0.0,
  "discount": 0.0,
  "olandsCount": 0,
  "topSize": 0.0,
  "rightSize": 0.0,
  "unitOfMeasure": "string",
  "isRemoved": false,
  "previousId": "guid"
}
```

**Request Body Properties:**
- `id` (Guid): Unique identifier of the OLand unit
- `price` (decimal): Price of the OLand unit
- `discount` (decimal): Discount applied to the OLand unit
- `olandsCount` (int): Number of OLand units
- `topSize` (decimal): Top size dimension
- `rightSize` (decimal): Right size dimension
- `unitOfMeasure` (string): Unit of measurement
- `isRemoved` (bool): Whether the OLand unit is removed
- `previousId` (Guid): ID of the previous version

**Response:** `OASISResult<string>`
- Returns a success message or error details

---

### 7. Update OLand Unit
**POST** `/api/OLand/update-oland`

**Description:** Updates an existing OLand unit. This operation is restricted to Wizard-level users.

**Authorization:** Required (Wizard level only)

**Request Body:** `IOLand`

```json
{
  "id": "guid",
  "price": 0.0,
  "discount": 0.0,
  "olandsCount": 0,
  "topSize": 0.0,
  "rightSize": 0.0,
  "unitOfMeasure": "string",
  "isRemoved": false,
  "previousId": "guid"
}
```

**Request Body Properties:** Same as "Save OLand Unit"

**Response:** `OASISResult<string>`
- Returns a success message or error details

---

## Enum Types

### AvatarType
```csharp
public enum AvatarType
{
    Wizard,  // 0 - Administrator level access
    User,    // 1 - Standard user access
    System   // 2 - System level access
}
```

### ProviderType
```csharp
public enum ProviderType
{
    None,                    // 0
    All,                     // 1
    Default,                 // 2
    SolanaOASIS,            // 3 - Solana blockchain
    ArbitrumOASIS,          // 4 - Arbitrum blockchain
    EthereumOASIS,          // 5 - Ethereum blockchain
    PolygonOASIS,           // 6 - Polygon blockchain
    EOSIOOASIS,             // 7 - EOSIO blockchain
    TelosOASIS,             // 8 - Telos blockchain
    SEEDSOASIS,             // 9 - SEEDS blockchain
    LoomOASIS,              // 10 - Loom blockchain
    TONOASIS,               // 11 - TON blockchain
    StellarOASIS,           // 12 - Stellar blockchain
    BlockStackOASIS,        // 13 - BlockStack
    HashgraphOASIS,         // 14 - Hashgraph
    ElrondOASIS,            // 15 - Elrond blockchain
    TRONOASIS,              // 16 - TRON blockchain
    CosmosBlockChainOASIS,  // 17 - Cosmos blockchain
    RootstockOASIS,         // 18 - Rootstock blockchain
    ChainLinkOASIS,         // 19 - ChainLink
    IPFSOASIS,              // 20 - IPFS
    PinataOASIS,            // 21 - Pinata
    HoloOASIS,              // 22 - Holochain
    MongoDBOASIS,           // 23 - MongoDB
    Neo4jOASIS,             // 24 - Neo4j
    SQLLiteDBOASIS,         // 25 - SQLite
    SQLServerDBOASIS,       // 26 - SQL Server
    OracleDBOASIS,          // 27 - Oracle Database
    GoogleCloudOASIS,       // 28 - Google Cloud
    AzureStorageOASIS,      // 29 - Azure Storage
    AzureCosmosDBOASIS,     // 30 - Azure Cosmos DB
    AWSOASIS,               // 31 - AWS
    UrbitOASIS,             // 32 - Urbit
    ThreeFoldOASIS,         // 33 - ThreeFold
    PLANOASIS,              // 34 - PLAN
    HoloWebOASIS,           // 35 - HoloWeb
    SOLIDOASIS,             // 36 - SOLID
    ActivityPubOASIS,       // 37 - ActivityPub
    ScuttlebuttOASIS,       // 38 - Scuttlebutt
    LocalFileOASIS          // 39 - Local File System
}
```

---

## Notes

- All endpoints return results wrapped in `OASISResult<T>` which provides standardized error handling and result information
- Wizard-level authorization is required for administrative operations (delete, save, update)
- The `IOLand` interface represents the structure of OLand units in the system
- Provider types determine which blockchain or storage system to use for operations
- All GUID parameters should be in standard GUID format
- Decimal values are used for pricing and measurements to ensure precision
