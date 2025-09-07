# KarmaController API Documentation

## Overview
The KarmaController provides endpoints for managing karma-related operations in the OASIS API. This includes retrieving karma weightings, managing avatar karma, and voting on karma weightings.

**Base Route:** `/api/karma`

## Implemented Endpoints

### 1. Get Karma for Avatar

#### GET `/api/karma/get-karma-for-avatar/{avatarId}`
Retrieves the total karma value for a specific avatar.

**Parameters:**
- `avatarId` (Guid, required): The unique identifier of the avatar

**Response:**
- Returns `OASISResult<long>` containing the avatar's karma value

**Example Request:**
```
GET /api/karma/get-karma-for-avatar/12345678-1234-1234-1234-123456789012
```

#### GET `/api/karma/get-karma-for-avatar/{avatarId}/{providerType}/{setGlobally}`
Retrieves the total karma value for a specific avatar using a specified provider.

**Parameters:**
- `avatarId` (Guid, required): The unique identifier of the avatar
- `providerType` (ProviderType, required): The provider to use for the request
- `setGlobally` (bool, optional): Whether to set this provider globally for future requests (default: false)

**Response:**
- Returns `OASISResult<long>` containing the avatar's karma value

**Example Request:**
```
GET /api/karma/get-karma-for-avatar/12345678-1234-1234-1234-123456789012/EthereumOASIS/false
```

### 2. Get Karma Akashic Records for Avatar

#### GET `/api/karma/get-karma-akashic-records-for-avatar/{avatarId}`
Retrieves the karma akashic records (detailed karma history) for a specific avatar.

**Parameters:**
- `avatarId` (Guid, required): The unique identifier of the avatar

**Response:**
- Returns `OASISResult<IEnumerable<IKarmaAkashicRecord>>` containing the avatar's karma history

**Example Request:**
```
GET /api/karma/get-karma-akashic-records-for-avatar/12345678-1234-1234-1234-123456789012
```

#### GET `/api/karma/get-karma-akashic-records-for-avatar/{avatarId}/{providerType}/{setGlobally}`
Retrieves the karma akashic records for a specific avatar using a specified provider.

**Parameters:**
- `avatarId` (Guid, required): The unique identifier of the avatar
- `providerType` (ProviderType, required): The provider to use for the request
- `setGlobally` (bool, optional): Whether to set this provider globally for future requests (default: false)

**Response:**
- Returns `OASISResult<IEnumerable<IKarmaAkashicRecord>>` containing the avatar's karma history

**Example Request:**
```
GET /api/karma/get-karma-akashic-records-for-avatar/12345678-1234-1234-1234-123456789012/EthereumOASIS/false
```

### 3. Add Karma to Avatar

#### POST `/api/karma/add-karma-to-avatar/{avatarId}`
Adds positive karma to a specific avatar. Requires authentication.

**Authentication:** Required

**Parameters:**
- `avatarId` (Guid, required): The unique identifier of the avatar

**Request Body:**
```json
{
  "KarmaType": "string",
  "karmaSourceType": "string",
  "KaramSourceTitle": "string",
  "KarmaSourceDesc": "string"
}
```

**Request Body Properties:**
- `KarmaType` (string, required): The type of positive karma (must be a valid KarmaTypePositive enum value)
- `karmaSourceType` (string, required): Where the karma was earned (must be a valid KarmaSourceType enum value)
- `KaramSourceTitle` (string, required): The name of the app/website/game where the karma was earned
- `KarmaSourceDesc` (string, required): The description of the app/website/game where the karma was earned

**Response:**
- Returns `OASISResult<KarmaAkashicRecord>` containing the created karma record

**Example Request:**
```json
POST /api/karma/add-karma-to-avatar/12345678-1234-1234-1234-123456789012
Content-Type: application/json

{
  "KarmaType": "HelpOtherPerson",
  "karmaSourceType": "Website",
  "KaramSourceTitle": "Community Help Portal",
  "KarmaSourceDesc": "Helped a community member with technical support"
}
```

#### POST `/api/karma/add-karma-to-avatar/{avatarId}/{providerType}/{setGlobally}`
Adds positive karma to a specific avatar using a specified provider. Requires authentication.

**Authentication:** Required

**Parameters:**
- `avatarId` (Guid, required): The unique identifier of the avatar
- `providerType` (ProviderType, required): The provider to use for the request
- `setGlobally` (bool, optional): Whether to set this provider globally for future requests (default: false)

**Request Body:**
```json
{
  "KarmaType": "string",
  "karmaSourceType": "string",
  "KaramSourceTitle": "string",
  "KarmaSourceDesc": "string"
}
```

**Response:**
- Returns `OASISResult<KarmaAkashicRecord>` containing the created karma record

**Example Request:**
```json
POST /api/karma/add-karma-to-avatar/12345678-1234-1234-1234-123456789012/EthereumOASIS/false
Content-Type: application/json

{
  "KarmaType": "Volunteering",
  "karmaSourceType": "Game",
  "KaramSourceTitle": "OurWorld Game",
  "KarmaSourceDesc": "Volunteered at local community center"
}
```

### 4. Remove Karma from Avatar

#### POST `/api/karma/remove-karma-from-avatar/{avatarId}`
Removes negative karma from a specific avatar. Requires authentication.

**Authentication:** Required

**Parameters:**
- `avatarId` (Guid, required): The unique identifier of the avatar

**Request Body:**
```json
{
  "KarmaType": "string",
  "karmaSourceType": "string",
  "KaramSourceTitle": "string",
  "KarmaSourceDesc": "string"
}
```

**Request Body Properties:**
- `KarmaType` (string, required): The type of negative karma (must be a valid KarmaTypeNegative enum value)
- `karmaSourceType` (string, required): Where the karma was lost (must be a valid KarmaSourceType enum value)
- `KaramSourceTitle` (string, required): The name of the app/website/game where the karma was lost
- `KarmaSourceDesc` (string, required): The description of the app/website/game where the karma was lost

**Response:**
- Returns `OASISResult<KarmaAkashicRecord>` containing the created karma record

**Example Request:**
```json
POST /api/karma/remove-karma-from-avatar/12345678-1234-1234-1234-123456789012
Content-Type: application/json

{
  "KarmaType": "DropLitter",
  "karmaSourceType": "Game",
  "KaramSourceTitle": "OurWorld Game",
  "KarmaSourceDesc": "Dropped litter in the virtual world"
}
```

#### POST `/api/karma/remove-karma-from-avatar/{avatarId}/{providerType}/{setGlobally}`
Removes negative karma from a specific avatar using a specified provider. Requires authentication.

**Authentication:** Required

**Parameters:**
- `avatarId` (Guid, required): The unique identifier of the avatar
- `providerType` (ProviderType, required): The provider to use for the request
- `setGlobally` (bool, optional): Whether to set this provider globally for future requests (default: false)

**Request Body:**
```json
{
  "KarmaType": "string",
  "karmaSourceType": "string",
  "KaramSourceTitle": "string",
  "KarmaSourceDesc": "string"
}
```

**Response:**
- Returns `OASISResult<KarmaAkashicRecord>` containing the created karma record

**Example Request:**
```json
POST /api/karma/remove-karma-from-avatar/12345678-1234-1234-1234-123456789012/EthereumOASIS/false
Content-Type: application/json

{
  "KarmaType": "BeingSelfish",
  "karmaSourceType": "Website",
  "KaramSourceTitle": "Community Forum",
  "KarmaSourceDesc": "Refused to help another community member"
}
```

## Enum Types

### KarmaTypePositive
The following are valid values for positive karma types:

```
None, OurWorld, OurWorldPickupLitter, OurWorldHelpOtherPlayer, OurWorldHelpOtherPlayers, 
OurWorldDefendPlayer, OurWorldDefendPlayers, OurWorldDefendBase, OurWorldBeSelfless, 
OurWorldBeAHero, OurWorldBeASuperHero, OurWorldBeSuperman, OurWorlBeATeamPlayer, 
OurWorldLevelUp, OurWorldBeingPresent, OurWorldBeingDetermined, OurWorldBeingMindful, 
OurWorldBeingHappy, OurWorldBeingPeaceful, OurWorldBeingWise, OurWorldBeingPositive, 
OurWorldBeingFast, OurWorldBeingSuperFast, OurWorldBeingStrong, OurWorldBeingSuperStrong, 
OurWorldBeingGrateful, OurWorldSpeakingYourTruth, OurWorldOther, PickupLitter, 
HelpOtherPerson, HelpOtherPeople, DefendOtherPerson, DefendOtherPeople, BeSelfless, 
BeAHero, BeASuperHero, BeSuperman, BeATeamPlayer, LevelUp, BeingPresent, BeingDetermined, 
BeingMindful, BeingHappy, BeingPeaceful, BeingWise, BeingPositive, BeingFast, 
BeingSuperFast, BeingStrong, BeingSuperStrong, BeingGrateful, SpeakingYourTruth, 
NutritionBecomeVegan, NutritionBecomeVegeterain, NutritionBecomePesetarian, 
NutritionEatDrinkHealthy, SelfHelpImprovement, HelpingTheEnvironment, HelpingAnimals, 
KeepThePeace, HelpLocalCommunity, HelpElderly, HelpTheHomeless, HelpKidsOnStreets, 
HelpKids, Volunteering, ContributingTowardsAGoodCauseContributor, 
ContributingTowardsAGoodCauseSharer, ContributingTowardsAGoodCauseAdministrator, 
ContributingTowardsAGoodCauseCreatorOrganiser, ContributingTowardsAGoodCauseFunder, 
ContributingTowardsAGoodCauseSpeaker, ContributingTowardsAGoodCausePeacefulProtesterActivist, 
PayWithSeeds, DonateWithSeeds, RewardWithSeeds, SendInviteToJoinSeeds, 
AcceptInviteToJoinSeeds, ContributingToTheOASISWithCode, ContributingToTheOASISWithPR, 
ContributingToTheOASISWithSupport, ContributingToTheOASISWithMarketing, 
ContributingToTheOASISWithFunding, ContributingToTheOASISWithSales, 
ContributingToTheOASIS, Other
```

### KarmaTypeNegative
The following are valid values for negative karma types:

```
None, OurWorldDropLitter, OurWorldDisrespectOtherPlayer, OurWorldAttackOtherPlayer, 
OurWorldBeSelfish, OurWorldNotTeamPlayer, DropLitter, DisrespectPersonOrPeople, 
AttackVerballyOtherPersonOrPeople, AttackPhysciallyOtherPersonOrPeople, HarmingAnimals, 
HarmingChildren, HarmingNature, BeingSelfish, NotTeamPlayer, NutritionEatMeat, 
NutritionEatDiary, NutritionEatDrinkUnhealthy, Other
```

### KarmaSourceType
The following are valid values for karma source types:

```
IPhoneApp, AndroidApp, WindowsPhoneApp, OtherApp, dApp, hApp, Website, Game, 
Cloud, Service, API, Platform, Other
```

### ProviderType
The following are valid values for provider types:

```
None, All, Default, SolanaOASIS, ArbitrumOASIS, EthereumOASIS, PolygonOASIS, 
EOSIOOASIS, TelosOASIS, SEEDSOASIS, LoomOASIS, TONOASIS, StellarOASIS, 
BlockStackOASIS, HashgraphOASIS, ElrondOASIS, TRONOASIS, CosmosBlockChainOASIS, 
RootstockOASIS, ChainLinkOASIS, IPFSOASIS, PinataOASIS, HoloOASIS, MongoDBOASIS, 
Neo4jOASIS, SQLLiteDBOASIS, SQLServerDBOASIS, OracleDBOASIS, GoogleCloudOASIS, 
AzureStorageOASIS, AzureCosmosDBOASIS, AWSOASIS, UrbitOASIS, ThreeFoldOASIS, 
PLANOASIS, HoloWebOASIS, SOLIDOASIS, ActivityPubOASIS, ScuttlebuttOASIS, 
LocalFileOASIS
```

## Notes

- All endpoints that require authentication need a valid JWT token in the Authorization header
- The `setGlobally` parameter determines whether the specified provider should be used for all future requests or just the current request
- Enum values are case-sensitive and must match exactly as specified
- Error responses will include detailed messages indicating which enum values are valid if invalid values are provided
- The controller uses CORS and is configured to allow cross-origin requests

## Excluded Endpoints

The following endpoints are excluded from this documentation as they are not fully implemented (return empty results or contain TODO comments):

- `get-positive-karma-weighting` endpoints
- `get-negative-karma-weighting` endpoints  
- `vote-for-positive-karma-weighting` endpoints
- `vote-for-negative-karma-weighting` endpoints
- `set-positive-karma-weighting` endpoints
- `set-negative-karma-weighting` endpoints
