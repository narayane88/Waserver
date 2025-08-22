# Changelog

All notable changes to the WhatsApp Server project will be documented in this file.

## [1.2.0] - 2025-08-22

### Added
- **WhatsApp Number Check Endpoint**: `POST /api/accounts/:id/check-whatsapp`
  - Validates if a phone number is registered on WhatsApp
  - Returns comprehensive information including JID and business account status
  - Supports international number formats with auto-normalization
  - Smart country code handling (auto-adds +91 for 10-digit numbers)

### Enhanced
- **API Documentation**: Complete endpoint documentation in main response
- **Phone Number Validation**: Enhanced regex validation for international formats
- **Error Handling**: Improved error messages and status codes
- **Type Safety**: Added comprehensive TypeScript interfaces

### Technical Details
- Added `WhatsAppNumberCheckRequest` and `WhatsAppNumberCheckResponse` types
- Implemented `whatsappNumberCheckSchema` validation
- Enhanced `SessionManager` with `checkWhatsAppNumber()` method
- Updated API documentation endpoint list

---

## [1.1.0] - 2025-08-22

### Added
- **Chat Retrieval Endpoint**: `GET /api/accounts/:id/chats`
  - Foundation for chat list functionality
  - Proper validation and error handling
  - Structured response format for future chat data

### Enhanced
- **API Structure**: Standardized response formats across all endpoints
- **Logging**: Improved request and error logging
- **Documentation**: Updated endpoint descriptions

### Technical Details
- Added `ChatInfo` interface for structured chat data
- Implemented `getChats()` method in SessionManager
- Updated messages router with chat endpoint

---

## [1.0.0] - Initial Release

### Core Features
- **Account Management**
  - Multiple WhatsApp account connections
  - QR code and pairing code authentication
  - Session persistence and restoration
  - Account status monitoring

- **Message Operations**
  - Text message sending
  - Media message support (images, documents, audio, video)
  - Location message support
  - Message status tracking

- **Contact Management**
  - Contact list retrieval
  - Individual contact lookup
  - Contact information management

- **Server Features**
  - RESTful API design
  - Comprehensive error handling
  - Request validation
  - CORS support
  - Health check endpoints

### Technical Architecture
- **Express.js** server framework
- **Baileys** WhatsApp Web API
- **TypeScript** for type safety
- **Joi** for request validation
- **Winston** for logging
- **Helmet** for security

### API Endpoints
- `POST /api/accounts/connect` - Connect WhatsApp account
- `GET /api/accounts` - List all accounts
- `GET /api/accounts/:id/status` - Get account status
- `GET /api/accounts/:id/qr` - Get QR code
- `DELETE /api/accounts/:id/disconnect` - Disconnect account
- `POST /api/accounts/:id/send-message` - Send messages
- `GET /api/accounts/:id/contacts` - Get contacts
- `GET /api/health` - Health check
- `GET /api/stats` - Server statistics

---

## Upcoming Features

### Planned for v1.3.0
- [ ] Message history retrieval
- [ ] Group management operations
- [ ] Bulk message sending
- [ ] Media download endpoints
- [ ] Advanced webhook configurations

### Planned for v1.4.0
- [ ] Database integration for chat storage
- [ ] User authentication system
- [ ] Rate limiting enhancements
- [ ] Message templates
- [ ] Analytics dashboard

---

## Migration Notes

### From v1.1.0 to v1.2.0
- No breaking changes
- New endpoint available: `POST /api/accounts/:id/check-whatsapp`
- Enhanced API documentation response

### From v1.0.0 to v1.1.0
- No breaking changes
- New endpoint available: `GET /api/accounts/:id/chats`
- Updated API documentation

---

## Development Notes

### Recent Improvements
- Enhanced TypeScript type definitions
- Improved error handling across all endpoints
- Better request validation with detailed error messages
- Comprehensive logging for debugging
- Phone number normalization for international support

### Code Quality
- Consistent API response format
- Proper HTTP status codes
- Comprehensive input validation
- Error recovery mechanisms
- Production-ready logging

---

*Last updated: August 22, 2025*