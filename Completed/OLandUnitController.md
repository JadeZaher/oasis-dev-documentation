# OLandUnitController

## Overview

The `OLandUnitController` is an administrative API controller that provides CRUD (Create, Read, Update, Delete) operations for managing OLand units in the OASIS system. OLand units represent virtual land parcels with specific dimensions, pricing, and availability status.

## Base Route

```
api/admin/olandunit
```

## Authentication

All endpoints require authorization. The controller inherits from `OASISControllerBase` and uses the `[Authorize]` attribute.

## Endpoints

### 1. Create OLand Unit

**POST** `/api/admin/olandunit`

Creates a new OLand unit with the specified properties.

#### Request Body

```json
{
  "price": 100.50,
  "discount": 10.0,
  "olandsCount": 1,
  "topSize": 10.5,
  "rightSize": 15.0,
  "unitOfMeasure": "meters",
  "isRemoved": false
}
```

#### Response

Returns an `OASISResult<string>` containing the ID of the created OLand unit.

```json
{
  "result": "550e8400-e29b-41d4-a716-446655440000",
  "isError": false,
  "message": "OLand unit created successfully"
}
```

---

### 2. Update OLand Unit

**PUT** `/api/admin/olandunit/{id}`

Updates an existing OLand unit with the specified ID.

#### Parameters

- `id` (Guid, required): The unique identifier of the OLand unit to update

#### Request Body

```json
{
  "price": 120.75,
  "discount": 15.0,
  "olandsCount": 1,
  "topSize": 12.0,
  "rightSize": 18.0,
  "unitOfMeasure": "meters",
  "isRemoved": false
}
```

#### Response

Returns an `OASISResult<string>` containing the ID of the updated OLand unit.

```json
{
  "result": "550e8400-e29b-41d4-a716-446655440000",
  "isError": false,
  "message": "OLand unit updated successfully"
}
```

---

### 3. Delete OLand Unit

**DELETE** `/api/admin/olandunit/{id}`

Deletes an OLand unit with the specified ID.

#### Parameters

- `id` (Guid, required): The unique identifier of the OLand unit to delete

#### Response

Returns an `OASISResult<bool>` indicating whether the deletion was successful.

```json
{
  "result": true,
  "isError": false,
  "message": "OLand unit deleted successfully"
}
```

---

### 4. Get OLand Unit

**GET** `/api/admin/olandunit/{id}`

Retrieves a specific OLand unit by its unique identifier.

#### Parameters

- `id` (Guid, required): The unique identifier of the OLand unit to retrieve

#### Response

Returns an `OASISResult<IOLand>` containing the OLand unit data.

```json
{
  "result": {
    "id": "550e8400-e29b-41d4-a716-446655440000",
    "price": 100.50,
    "discount": 10.0,
    "olandsCount": 1,
    "topSize": 10.5,
    "rightSize": 15.0,
    "unitOfMeasure": "meters",
    "isRemoved": false,
    "previousId": "00000000-0000-0000-0000-000000000000"
  },
  "isError": false,
  "message": "OLand unit retrieved successfully"
}
```

---

### 5. Get All OLand Units

**GET** `/api/admin/olandunit/GetAll`

Retrieves all OLand units in the system.

#### Response

Returns an `OASISResult<IEnumerable<IOLand>>` containing a collection of all OLand units.

```json
{
  "result": [
    {
      "id": "550e8400-e29b-41d4-a716-446655440000",
      "price": 100.50,
      "discount": 10.0,
      "olandsCount": 1,
      "topSize": 10.5,
      "rightSize": 15.0,
      "unitOfMeasure": "meters",
      "isRemoved": false,
      "previousId": "00000000-0000-0000-0000-000000000000"
    },
    {
      "id": "550e8400-e29b-41d4-a716-446655440001",
      "price": 200.75,
      "discount": 5.0,
      "olandsCount": 2,
      "topSize": 20.0,
      "rightSize": 25.0,
      "unitOfMeasure": "feet",
      "isRemoved": false,
      "previousId": "00000000-0000-0000-0000-000000000000"
    }
  ],
  "isError": false,
  "message": "OLand units retrieved successfully"
}
```

## Data Models

### ManageOlandUnitRequestDto

The request DTO used for creating and updating OLand units.

| Property | Type | Description |
|----------|------|-------------|
| `price` | decimal | The monetary value assigned to this OLand unit |
| `discount` | decimal | The percentage or fixed amount discount for this OLand unit |
| `olandsCount` | int | The number of OLand units in this batch or group |
| `topSize` | decimal | The vertical or top measurement of the OLand unit |
| `rightSize` | decimal | The horizontal or right measurement of the OLand unit |
| `unitOfMeasure` | string | The measurement unit used for TopSize and RightSize (e.g., "meters", "feet", "pixels") |
| `isRemoved` | bool | Indicates whether the OLand unit is marked as removed (soft-deleted) |

### IOLand Interface

The interface representing an OLand unit with all its properties.

| Property | Type | Description |
|----------|------|-------------|
| `id` | Guid | Unique identifier of the OLand unit |
| `price` | decimal | The monetary value assigned to this OLand unit |
| `discount` | decimal | The percentage or fixed amount discount for this OLand unit |
| `olandsCount` | int | The number of OLand units in this batch or group |
| `topSize` | decimal | The vertical or top measurement of the OLand unit |
| `rightSize` | decimal | The horizontal or right measurement of the OLand unit |
| `unitOfMeasure` | string | The measurement unit used for dimensions |
| `isRemoved` | bool | Indicates whether the OLand unit is marked as removed |
| `previousId` | Guid | Reference to the previous version of this OLand unit (for versioning) |

## Error Handling

All endpoints return an `OASISResult<T>` object that includes:

- `result`: The actual data or result
- `isError`: Boolean indicating if an error occurred
- `message`: Descriptive message about the operation result
- `exception`: Exception details if an error occurred

## Dependencies

- `IOlandService`: Service interface for managing OLand operations
- `OASISControllerBase`: Base controller class providing common OASIS functionality

## Usage Examples

### Creating a New OLand Unit

```bash
curl -X POST "https://api.oasis.com/api/admin/olandunit" \
  -H "Authorization: Bearer YOUR_TOKEN" \
  -H "Content-Type: application/json" \
  -d '{
    "price": 100.50,
    "discount": 10.0,
    "olandsCount": 1,
    "topSize": 10.5,
    "rightSize": 15.0,
    "unitOfMeasure": "meters",
    "isRemoved": false
  }'
```

### Updating an OLand Unit

```bash
curl -X PUT "https://api.oasis.com/api/admin/olandunit/550e8400-e29b-41d4-a716-446655440000" \
  -H "Authorization: Bearer YOUR_TOKEN" \
  -H "Content-Type: application/json" \
  -d '{
    "price": 120.75,
    "discount": 15.0,
    "olandsCount": 1,
    "topSize": 12.0,
    "rightSize": 18.0,
    "unitOfMeasure": "meters",
    "isRemoved": false
  }'
```

### Retrieving a Specific OLand Unit

```bash
curl -X GET "https://api.oasis.com/api/admin/olandunit/550e8400-e29b-41d4-a716-446655440000" \
  -H "Authorization: Bearer YOUR_TOKEN"
```

### Retrieving All OLand Units

```bash
curl -X GET "https://api.oasis.com/api/admin/olandunit/GetAll" \
  -H "Authorization: Bearer YOUR_TOKEN"
```

### Deleting an OLand Unit

```bash
curl -X DELETE "https://api.oasis.com/api/admin/olandunit/550e8400-e29b-41d4-a716-446655440000" \
  -H "Authorization: Bearer YOUR_TOKEN"
```

## Notes

- All endpoints require proper authorization
- The controller is designed for administrative operations
- OLand units support versioning through the `previousId` property
- The `isRemoved` flag allows for soft deletion of OLand units
- Dimensions can be specified in various units of measure
- The system supports batch operations through the `olandsCount` property
