# WalletController API Documentation

## Overview
The WalletController provides endpoints for managing wallet transactions within the OASIS API. This controller handles token transfers between different blockchain providers.

## Base URL
```
/api/wallet
```

## Endpoints

### Send Token

**Endpoint:** `POST /api/wallet/send_token`

**Description:** Sends a given token to the target provider.

**Authorization:** Required

**Request Body:**
```json
{
  "fromWalletAddress": "string",
  "toWalletAddress": "string",
  "fromProviderType": "ProviderType",
  "toProviderType": "ProviderType",
  "amount": "decimal",
  "memoText": "string"
}
```

**Request Body Properties:**
- `fromWalletAddress` (string): The wallet address to send tokens from
- `toWalletAddress` (string): The wallet address to send tokens to
- `fromProviderType` (ProviderType): The provider type for the source wallet
- `toProviderType` (ProviderType): The provider type for the destination wallet
- `amount` (decimal): The amount of tokens to send
- `memoText` (string): Optional memo text for the transaction

**Response:**
```json
{
  "result": {
    "transactionResult": "string"
  },
  "isError": "boolean",
  "message": "string",
  "exception": "string",
  "innerException": "string",
  "stackTrace": "string"
}
```

**Response Properties:**
- `result.transactionResult` (string): The result of the transaction
- `isError` (boolean): Indicates if the operation resulted in an error
- `message` (string): Success or error message
- `exception` (string): Exception details if an error occurred
- `innerException` (string): Inner exception details if available
- `stackTrace` (string): Stack trace if an error occurred

## Enums

### ProviderType
The ProviderType enum defines the available blockchain and storage providers:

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
    // Holochain Providers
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

## Example Usage

### Send Token Request
```json
{
  "fromWalletAddress": "0x1234567890abcdef1234567890abcdef12345678",
  "toWalletAddress": "0xabcdef1234567890abcdef1234567890abcdef12",
  "fromProviderType": "EthereumOASIS",
  "toProviderType": "PolygonOASIS",
  "amount": 100.50,
  "memoText": "Payment for services"
}
```

### Send Token Response
```json
{
  "result": {
    "transactionResult": "0xabcdef1234567890abcdef1234567890abcdef1234567890abcdef1234567890abcdef"
  },
  "isError": false,
  "message": "Transaction completed successfully",
  "exception": null,
  "innerException": null,
  "stackTrace": null
}
```

## Notes
- The controller currently has only one implemented endpoint (`send_token`)
- There is a commented-out `clear_cache` endpoint that is not currently available
- The controller includes a TODO comment indicating that more WalletManager functions need to be copied over
- All endpoints require authorization
- The controller uses the OASISControllerBase as its base class
