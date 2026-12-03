# AUREXIA ECOSYSTEM - API REFERENCE

## Base URL
```
/api/ecosystem
```

## Endpoints

### POST /api/ecosystem
All state-changing operations use POST requests.

#### Actions

##### 1. Initialize System
```json
{
  "action": "initialize"
}
```
Response: System status confirmation

##### 2. Get Ecosystem Status
```json
{
  "action": "get-status"
}
```
Response:
```json
{
  "blockchain": {
    "chainLength": 1,
    "validityCheck": true,
    "consensus": "proof-of-work"
  },
  "tokens": {
    "circulating": 500000000,
    "staked": 0,
    "burned": 0
  },
  "characters": {
    "total": 0,
    "active": 0,
    "inBattle": 0
  }
}
```

##### 3. Create Wallet
```json
{
  "action": "create-wallet"
}
```
Response:
```json
{
  "address": "string",
  "publicKey": "string",
  "privateKey": "string",
  "balance": 1000,
  "stakedBalance": 0,
  "nonce": 0
}
```

##### 4. Mint Character
```json
{
  "action": "mint-character",
  "ownerAddress": "string",
  "name": "string",
  "rarity": "common|rare|epic|legendary",
  "image": "string (URL)"
}
```
Response:
```json
{
  "id": "char-123",
  "name": "Dragon Knight",
  "age": "baby",
  "ageInDays": 0,
  "level": 1,
  "price": 100,
  "stats": {
    "hp": 50,
    "attack": 10,
    "defense": 5,
    "speed": 15,
    "intelligence": 8,
    "wisdom": 10
  },
  "abilities": [
    {
      "id": "bite",
      "name": "Bite",
      "power": 10,
      "cooldown": 2,
      "type": "damage"
    }
  ]
}
```

##### 5. Get Character
```json
{
  "action": "get-character",
  "characterId": "char-123"
}
```
Response: Character object with updated age

##### 6. Join Queue
```json
{
  "action": "join-queue",
  "player": {
    "address": "string",
    "characterId": "string",
    "joinedAt": 1234567890,
    "status": "searching"
  },
  "type": "1v1|3v3"
}
```
Response:
```json
{
  "success": true,
  "queueSize": 2
}
```

##### 7. Get Active Matches
```json
{
  "action": "get-active-matches"
}
```
Response: Array of active Match objects

##### 8. Execute Battle Action
```json
{
  "action": "execute-battle-action",
  "battleId": "battle-123",
  "actorCharId": "char-123",
  "targetCharId": "char-456",
  "abilityId": "bite"
}
```
Response: Boolean (success)

### GET /api/ecosystem
Read-only queries use GET requests.

#### Query Parameters

##### Status
```
?query=status
```
Returns full ecosystem status

##### Security
```
?query=security
```
Returns:
```json
{
  "score": 99.99,
  "auditLogSize": 1234
}
```

##### Performance
```
?query=performance
```
Returns:
```json
{
  "cacheHealth": 45.5,
  "avgQueryTime": 32.4,
  "systemLoad": "low",
  "uptime": 3600
}
```

##### Tokens
```
?query=tokens
```
Returns:
```json
{
  "totalSupply": 1000000000,
  "circulatingSupply": 500000000,
  "stakedSupply": 0,
  "burnedSupply": 0,
  "priceUSD": 2.84,
  "marketCap": 1420000000
}
```

## Rate Limiting

- Limit: 100 requests per minute
- Header: `X-RateLimit-Remaining`
- Response on limit: 429 Too Many Requests

## Error Handling

All errors return JSON:
```json
{
  "error": "Error message"
}
```

### Status Codes
- 200: Success
- 400: Bad request
- 429: Rate limit exceeded
- 500: Internal server error

## Security

- All requests validated server-side
- Rate limiting per client IP
- Audit logging enabled
- Anti-cheat validation for battles

## Examples

### JavaScript/TypeScript
```typescript
// Initialize
const response = await fetch('/api/ecosystem', {
  method: 'POST',
  headers: { 'Content-Type': 'application/json' },
  body: JSON.stringify({ action: 'initialize' })
})

// Create wallet
const wallet = await fetch('/api/ecosystem', {
  method: 'POST',
  headers: { 'Content-Type': 'application/json' },
  body: JSON.stringify({ action: 'create-wallet' })
}).then(r => r.json()).then(d => d.data)

// Get status
const status = await fetch('/api/ecosystem?query=status').then(r => r.json())
```

### Python
```python
import requests

# Initialize
response = requests.post('/api/ecosystem', json={'action': 'initialize'})

# Create wallet
wallet = requests.post('/api/ecosystem', json={'action': 'create-wallet'}).json()['data']

# Get status
status = requests.get('/api/ecosystem?query=status').json()
```

## Webhook Events (Future)

- Character minted
- Battle completed
- Token transferred
- Character aged up

Status: Implementation planned for v1.1

---

**Last Updated**: July 16, 2026
**API Version**: 1.0
**Status**: Production Ready
