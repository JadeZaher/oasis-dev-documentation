# SearchController API Documentation

## Overview
The SearchController provides endpoints for searching across the OASIS platform, supporting both avatar and holon searches with configurable provider types.

## Base URL
```
/api/Search
```

## Endpoints

### 1. Search with Default Provider
**GET** `/api/Search/{searchParams}`

Performs a search using the default storage provider.

#### Parameters
- **searchParams** (SearchParams) - The search parameters object

#### Request Body
```json
{
  "avatarId": "00000000-0000-0000-0000-000000000000",
  "searchOnlyForCurrentAvatar": true,
  "searchGroups": [
    {
      "holonType": "Avatar",
      "previousSearchGroupOperator": "And",
      "searchAvatars": true,
      "searchHolons": false,
      "avatarSerachParams": {
        "searchAllFields": false,
        "searchAvatarWalletParams": null,
        "providerUsername": false,
        "avatarId": false,
        "title": false,
        "firstName": true,
        "lastName": true,
        "username": true,
        "email": false,
        "avatarType": false,
        "acceptTerms": false,
        "isVerified": false,
        "verifiedDate": false,
        "lastBeamedIn": false,
        "lastBeamedOut": false,
        "isBeamedIn": false,
        "providerUniqueStorageKey": false,
        "providerMetaData": false,
        "metaData": false,
        "version": false,
        "versionId": false,
        "previousVersionId": false,
        "previousVersionProviderUniqueStorageKey": false,
        "isActive": false,
        "createdByAvatarId": false,
        "createdDate": false,
        "modifiedByAvatarId": false,
        "modifiedDate": false,
        "deletedByAvatarId": false,
        "deletedDate": false,
        "createdProviderType": false,
        "createdOASISType": false
      },
      "holonSearchParams": null
    }
  ]
}
```

#### Response
```json
{
  "result": {
    "numberOfResults": 5,
    "numberOfDuplicates": 0,
    "searchResultAvatars": [
      {
        "id": "00000000-0000-0000-0000-000000000000",
        "firstName": "John",
        "lastName": "Doe",
        "username": "johndoe",
        "email": "john@example.com"
      }
    ],
    "searchResultHolons": []
  },
  "isError": false,
  "message": "Search completed successfully"
}
```

### 2. Search with Specific Provider
**GET** `/api/Search/{searchParams}/{providerType}/{setGlobally}`

Performs a search using a specific storage provider.

#### Parameters
- **searchParams** (SearchParams) - The search parameters object
- **providerType** (ProviderType) - The storage provider type to use
- **setGlobally** (bool) - Whether to set this provider globally (default: false)

#### Request Body
Same as endpoint 1.

#### Response
Same as endpoint 1.

## Data Types

### SearchParams
```json
{
  "avatarId": "string (GUID)",
  "searchOnlyForCurrentAvatar": "boolean",
  "searchGroups": "array of SearchGroupBase"
}
```

### SearchGroupBase
```json
{
  "holonType": "HolonType enum",
  "previousSearchGroupOperator": "SearchParamGroupOperator enum",
  "searchAvatars": "boolean",
  "searchHolons": "boolean",
  "avatarSerachParams": "ISearchAvatarParams object",
  "holonSearchParams": "ISearchHolonParams object"
}
```

### ISearchAvatarParams
```json
{
  "searchAllFields": "boolean",
  "searchAvatarWalletParams": "ISearchAvatarWalletParams object",
  "providerUsername": "boolean",
  "avatarId": "boolean",
  "title": "boolean",
  "firstName": "boolean",
  "lastName": "boolean",
  "username": "boolean",
  "email": "boolean",
  "avatarType": "boolean",
  "acceptTerms": "boolean",
  "isVerified": "boolean",
  "verifiedDate": "boolean",
  "lastBeamedIn": "boolean",
  "lastBeamedOut": "boolean",
  "isBeamedIn": "boolean",
  "providerUniqueStorageKey": "boolean",
  "providerMetaData": "boolean",
  "metaData": "boolean",
  "version": "boolean",
  "versionId": "boolean",
  "previousVersionId": "boolean",
  "previousVersionProviderUniqueStorageKey": "boolean",
  "isActive": "boolean",
  "createdByAvatarId": "boolean",
  "createdDate": "boolean",
  "modifiedByAvatarId": "boolean",
  "modifiedDate": "boolean",
  "deletedByAvatarId": "boolean",
  "deletedDate": "boolean",
  "createdProviderType": "boolean",
  "createdOASISType": "boolean"
}
```

### ISearchResults
```json
{
  "numberOfResults": "integer",
  "numberOfDuplicates": "integer",
  "searchResultAvatars": "array of IAvatar objects",
  "searchResultHolons": "array of IHolon objects"
}
```

## Enum Types

### ProviderType
```
None
All
Default
SolanaOASIS
ArbitrumOASIS
EthereumOASIS
PolygonOASIS
EOSIOOASIS
TelosOASIS
SEEDSOASIS
LoomOASIS
TONOASIS
StellarOASIS
BlockStackOASIS
HashgraphOASIS
ElrondOASIS
TRONOASIS
CosmosBlockChainOASIS
RootstockOASIS
ChainLinkOASIS
IPFSOASIS
PinataOASIS
HoloOASIS
MongoDBOASIS
Neo4jOASIS
SQLLiteDBOASIS
SQLServerDBOASIS
OracleDBOASIS
GoogleCloudOASIS
AzureStorageOASIS
AzureCosmosDBOASIS
AWSOASIS
UrbitOASIS
ThreeFoldOASIS
PLANOASIS
HoloWebOASIS
SOLIDOASIS
ActivityPubOASIS
ScuttlebuttOASIS
LocalFileOASIS
```

### HolonType
```
Default
All
Avatar
AvatarDetail
Mission
Chapter
Quest
InventoryItem
Park
Building
Restaurant
Cafe
TrainStation
UndergroundStation
BusStation
STARCelestialBody
CelestialBodyMetaDataDNA
STARCelestialSpace
GreatGrandSuperStar
GrandSuperStar
SuperStar
Star
Planet
Moon
Asteroid
Comet
Meteroid
Nebula
Zome
ZomeMetaDataDNA
STARZome
Holon
STARHolon
HolonMetaDataDNA
Omniverse
SuperVerse
Multiverse
Universe
GalaxyCluster
Galaxy
SolarSystem
Dimension
WormHole
BlackHole
Portal
StarGate
SpaceTimeDistortion
SpaceTimeAbnormally
TemporalRift
StarDust
CosmicWave
CosmicRay
GravitationalWave
NFT
STARNFT
GeoNFT
STARGeoNFT
GeoHotSpot
STARNETHolon
OAPP
OAPPTemplate
Runtime
Library
Plugin
DownloadedSTARNETHolon
DownloadedOAPP
DownloadedOAPPTemplate
DownloadedRuntime
DownloadedLibrary
DownloadedChapter
DownloadedMission
DownloadedQuest
DownloadedNFT
DownloadedGeoNFT
DownloadedGeoHotSpot
DownloadedInventoryItem
DownloadedCelestialSpace
DownloadedCelestialBody
DownloadedCelestialBodyMetaDataDNA
DownloadedHolon
DownloadedHolonMetaDataDNA
DownloadedZome
DownloadedZomeMetaDataDNA
DownloadedPlugin
InstalledSTARNETHolon
InstalledOAPP
InstalledOAPPTemplate
InstalledRuntime
InstalledLibrary
InstalledChapter
InstalledMission
InstalledQuest
InstalledNFT
InstalledGeoNFT
InstalledGeoHotSpot
InstalledInventoryItem
InstalledCelestialSpace
InstalledCelestialBody
InstalledCelestialBodyMetaDataDNA
InstalledHolon
InstalledHolonMetaDataDNA
InstalledZome
InstalledZomeMetaDataDNA
InstalledPlugin
None
```

### SearchParamGroupOperator
```
Or
And
```

## Usage Examples

### Example 1: Search for Avatars by Name
```bash
GET /api/Search/{
  "avatarId": "00000000-0000-0000-0000-000000000000",
  "searchOnlyForCurrentAvatar": false,
  "searchGroups": [
    {
      "holonType": "Avatar",
      "previousSearchGroupOperator": "And",
      "searchAvatars": true,
      "searchHolons": false,
      "avatarSerachParams": {
        "searchAllFields": false,
        "firstName": true,
        "lastName": true,
        "username": true
      }
    }
  ]
}
```

### Example 2: Search with Specific Provider
```bash
GET /api/Search/{
  "avatarId": "00000000-0000-0000-0000-000000000000",
  "searchOnlyForCurrentAvatar": true,
  "searchGroups": [
    {
      "holonType": "All",
      "previousSearchGroupOperator": "And",
      "searchAvatars": true,
      "searchHolons": true,
      "avatarSerachParams": {
        "searchAllFields": true
      }
    }
  ]
}/MongoDBOASIS/true
```

## Notes
- The SearchController inherits from OASISControllerBase
- CORS is enabled for all origins
- The controller uses SearchManager for handling search operations
- Provider activation is handled automatically when a specific provider type is specified
- Search results include both avatars and holons based on the search configuration
