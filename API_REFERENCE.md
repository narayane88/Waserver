# WhatsApp Server API Reference

## Overview
Baileys WhatsApp Server - A standalone server for managing multiple WhatsApp accounts using Baileys library.

**Base URL:** `http://localhost:3110`  
**Version:** 1.0.0

---

## Account Management

### Connect New WhatsApp Account
```
POST /api/accounts/connect
```

**Request Body:**
```json
{
  "id": "optional-custom-id",
  "phoneNumber": "+919960589622",
  "webhookUrl": "https://your-webhook.com/callback",
  "usePairingCode": false
}
```

**Response:**
```json
{
  "success": true,
  "data": {
    "id": "account_id",
    "status": "connecting",
    "qrCode": "data:image/png;base64,..."
  },
  "message": "Account creation initiated"
}
```

### List All Accounts
```
GET /api/accounts
```

**Response:**
```json
{
  "success": true,
  "data": {
    "accounts": [
      {
        "id": "2_bizflashindevice202508210325_1755746719393",
        "status": "connected",
        "phoneNumber": "+919960589622",
        "lastSeen": "2025-08-22T16:40:46.590Z",
        "userName": "Shree"
      }
    ],
    "total": 1
  }
}
```

### Get Account Status
```
GET /api/accounts/:id/status
```

**Response:**
```json
{
  "success": true,
  "data": {
    "id": "account_id",
    "status": "connected",
    "phoneNumber": "+919960589622",
    "lastConnected": "2025-08-22T16:40:46.590Z"
  }
}
```

### Get QR Code
```
GET /api/accounts/:id/qr
```

**Response:**
```json
{
  "success": true,
  "data": {
    "qrCode": "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAA..."
  }
}
```

### Disconnect Account
```
DELETE /api/accounts/:id/disconnect
```

**Query Parameters:**
- `cleanupSession` (boolean): Delete session files
- `forceLogout` (boolean): Force device logout

**Response:**
```json
{
  "success": true,
  "message": "Account disconnected successfully"
}
```

---

## Messages & Communication

### Send Message
```
POST /api/accounts/:id/send-message
```

**Text Message:**
```json
{
  "to": "919960589622@s.whatsapp.net",
  "message": {
    "text": "Hello World!"
  }
}
```

**Image Message:**
```json
{
  "to": "919960589622@s.whatsapp.net",
  "message": {
    "image": {
      "url": "https://example.com/image.jpg",
      "caption": "Image caption"
    }
  }
}
```

**Document Message:**
```json
{
  "to": "919960589622@s.whatsapp.net",
  "message": {
    "document": {
      "url": "https://example.com/document.pdf",
      "filename": "document.pdf",
      "caption": "Document caption"
    }
  }
}
```

**Location Message:**
```json
{
  "to": "919960589622@s.whatsapp.net",
  "message": {
    "location": {
      "latitude": 40.7128,
      "longitude": -74.0060,
      "name": "New York City",
      "address": "New York, NY, USA"
    }
  }
}
```

**Response:**
```json
{
  "success": true,
  "data": {
    "success": true,
    "messageId": "3EB0C431C5F4D9E2D1B2"
  },
  "message": "Message sent successfully"
}
```

### Get Chats
```
GET /api/accounts/:id/chats
```

**Response:**
```json
{
  "success": true,
  "data": [
    {
      "id": "919960589622@s.whatsapp.net",
      "name": "Contact Name",
      "isGroup": false,
      "phoneNumber": "919960589622",
      "lastMessageTime": 1692720000000,
      "unreadCount": 0
    }
  ],
  "message": "Retrieved 1 chats"
}
```

### Check WhatsApp Number
```
POST /api/accounts/:id/check-whatsapp
```

**Request Body:**
```json
{
  "phoneNumber": "+919960589622"
}
```

**Response (WhatsApp User):**
```json
{
  "success": true,
  "data": {
    "phoneNumber": "+919960589622",
    "isOnWhatsApp": true,
    "jid": "919960589622@s.whatsapp.net",
    "businessAccount": false
  },
  "message": "WhatsApp check completed for +919960589622"
}
```

**Response (Non-WhatsApp User):**
```json
{
  "success": true,
  "data": {
    "phoneNumber": "+911234567890",
    "isOnWhatsApp": false
  },
  "message": "WhatsApp check completed for +911234567890"
}
```

---

## Contacts

### Get All Contacts
```
GET /api/accounts/:id/contacts
```

**Response:**
```json
{
  "success": true,
  "data": [
    {
      "jid": "919960589622@s.whatsapp.net",
      "name": "Contact Name",
      "phoneNumber": "919960589622"
    }
  ]
}
```

### Get Specific Contact
```
GET /api/accounts/:id/contacts/:phoneNumber
```

**Response:**
```json
{
  "success": true,
  "data": {
    "jid": "919960589622@s.whatsapp.net",
    "name": "Contact Name",
    "phoneNumber": "919960589622"
  }
}
```

---

## Server Status

### Health Check
```
GET /api/health
```

**Response:**
```json
{
  "success": true,
  "data": {
    "status": "healthy",
    "timestamp": "2025-08-22T16:51:00.000Z",
    "uptime": 3600
  }
}
```

### Server Statistics
```
GET /api/stats
```

**Response:**
```json
{
  "success": true,
  "data": {
    "activeAccounts": 3,
    "totalSessions": 5,
    "serverUptime": 3600,
    "memoryUsage": {
      "used": "150MB",
      "total": "512MB"
    }
  }
}
```

---

## Error Responses

### Standard Error Format
```json
{
  "success": false,
  "error": "Error message",
  "message": "Detailed error description"
}
```

### Common Error Codes

| HTTP Code | Error Type | Description |
|-----------|------------|-------------|
| 400 | Bad Request | Invalid request parameters |
| 404 | Not Found | Account or resource not found |
| 500 | Internal Error | Server or connection error |
| 501 | Not Implemented | Feature not yet available |

### Account Status Codes

| Status | Description |
|---------|-------------|
| `connecting` | Account is establishing connection |
| `connected` | Account is active and ready |
| `disconnected` | Account is offline |
| `error` | Connection error occurred |

---

## Phone Number Formats

### Supported Formats
- International: `+919960589622`
- Without plus: `919960589622`
- Local (auto +91): `9960589622`

### Validation Rules
- 7-15 digits total
- Optional `+` prefix
- No spaces or special characters
- Auto-adds India country code (+91) for 10-digit numbers

---

## Webhooks

### Webhook Events
- `connection.update` - Account connection status changes
- `message.received` - New message received
- `message.status` - Message status updates
- `account.disconnected` - Account disconnection

### Webhook Payload Format
```json
{
  "event": "message.received",
  "accountId": "account_id",
  "timestamp": 1692720000000,
  "data": {
    "messageId": "message_id",
    "from": "sender_jid",
    "message": {
      "type": "text",
      "text": "Hello"
    }
  }
}
```

---

## Rate Limits

- Account creation: 1 per 30 seconds
- Message sending: 20 per minute per account
- Number checking: 10 per minute per account
- API requests: 100 per minute per IP

---

## Best Practices

1. **Account Management:**
   - Always check account status before operations
   - Handle connection states properly
   - Implement reconnection logic

2. **Message Sending:**
   - Validate phone numbers before sending
   - Handle message failures gracefully
   - Respect WhatsApp's rate limits

3. **Error Handling:**
   - Implement proper error handling for all endpoints
   - Log errors for debugging
   - Use appropriate HTTP status codes

4. **Security:**
   - Validate all input parameters
   - Use HTTPS in production
   - Implement authentication if needed

---

## Examples

### Quick Start
```bash
# 1. Connect account
curl -X POST "http://localhost:3110/api/accounts/connect" \
  -H "Content-Type: application/json" \
  -d '{"phoneNumber": "+919960589622"}'

# 2. Check account status
curl "http://localhost:3110/api/accounts/{account_id}/status"

# 3. Send message
curl -X POST "http://localhost:3110/api/accounts/{account_id}/send-message" \
  -H "Content-Type: application/json" \
  -d '{"to": "919960589622@s.whatsapp.net", "message": {"text": "Hello!"}}'

# 4. Check WhatsApp number
curl -X POST "http://localhost:3110/api/accounts/{account_id}/check-whatsapp" \
  -H "Content-Type: application/json" \
  -d '{"phoneNumber": "+919960589622"}'
```

### JavaScript Example
```javascript
const api = 'http://localhost:3110';

// Check if number is on WhatsApp
async function checkWhatsApp(accountId, phoneNumber) {
  const response = await fetch(`${api}/api/accounts/${accountId}/check-whatsapp`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ phoneNumber })
  });
  return await response.json();
}

// Send message
async function sendMessage(accountId, to, message) {
  const response = await fetch(`${api}/api/accounts/${accountId}/send-message`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ to, message })
  });
  return await response.json();
}
```

---

*Last updated: August 22, 2025*