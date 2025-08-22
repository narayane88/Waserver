# WhatsApp Server Setup Guide

## Quick Start

### Prerequisites
- Node.js 18+ 
- npm or yarn
- Active internet connection

### Installation
```bash
# 1. Install dependencies
npm install

# 2. Start development server
npm run dev

# 3. Server will be available at
http://localhost:3110
```

### First Connection
```bash
# 1. Connect your first WhatsApp account
curl -X POST "http://localhost:3110/api/accounts/connect" \
  -H "Content-Type: application/json" \
  -d '{"phoneNumber": "+919960589622"}'

# 2. Get QR code (if not using pairing code)
curl "http://localhost:3110/api/accounts/{account_id}/qr"

# 3. Scan QR code with WhatsApp mobile app
# 4. Check connection status
curl "http://localhost:3110/api/accounts/{account_id}/status"
```

## Project Structure
```
baileys-server/
├── src/
│   ├── managers/
│   │   ├── SessionManager.ts      # Core WhatsApp session management
│   │   ├── SessionManagerSingleton.ts
│   │   └── WebhookManager.ts      # Webhook handling
│   ├── routes/
│   │   ├── accounts.ts           # Account management endpoints
│   │   ├── contacts.ts           # Contact management endpoints
│   │   ├── messages.ts           # Message & WhatsApp check endpoints
│   │   └── status.ts             # Server status endpoints
│   ├── utils/
│   │   ├── logger.ts             # Logging utilities
│   │   └── validation.ts         # Request validation schemas
│   ├── server.ts                 # Main Express server
│   └── types.ts                  # TypeScript type definitions
├── sessions/                     # WhatsApp session storage
├── API_REFERENCE.md             # Complete API documentation
└── package.json
```

## Key Features Implemented
- ✅ Multiple WhatsApp account management
- ✅ QR code and pairing code authentication
- ✅ Message sending (text, image, document, location)
- ✅ WhatsApp number validation
- ✅ Chat list retrieval
- ✅ Contact management
- ✅ Session persistence
- ✅ Webhook support
- ✅ Comprehensive error handling

## Recent Additions
- **WhatsApp Number Check**: `POST /api/accounts/:id/check-whatsapp`
- **Chat Retrieval**: `GET /api/accounts/:id/chats`
- **Enhanced Documentation**: Complete API reference

## Configuration
Environment variables can be set in `.env`:
```env
PORT=3110
CORS_ORIGIN=*
NODE_ENV=development
```

## Production Deployment
```bash
# 1. Build for production
npm run build

# 2. Start production server
npm start

# 3. Use process manager (PM2)
pm2 start dist/server.js --name whatsapp-server
```

## Troubleshooting

### Common Issues
1. **QR Code not appearing**: Check account status, ensure account is in 'connecting' state
2. **Session not persisting**: Verify `sessions/` directory permissions
3. **Connection errors**: Check internet connection and WhatsApp server status
4. **Rate limiting**: Wait 30 seconds between account creation attempts

### Logs
Server logs are available in console. For production, consider using:
- PM2 logs: `pm2 logs whatsapp-server`
- Custom log files via logger configuration

### Support
- Check API documentation: `API_REFERENCE.md`
- Review server logs for detailed error information
- Ensure all dependencies are properly installed

---

*Setup completed on: August 22, 2025*