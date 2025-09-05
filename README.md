# 📚 Public Quotes API - Beginner Project

A simple NestJS API that fetches and displays quotes from external APIs with Swagger documentation.

## 🚀 Quick Start

```bash
# Install dependencies
npm install

# Start development server
npm run start:dev

# Visit Swagger docs
open http://localhost:3001/api
```

## 📋 API Endpoints

| Endpoint | Description |
|----------|-------------|
| `GET /quotes/random` | Get a random quote |
| `GET /quotes` | Get quotes list (with pagination) |
| `GET /quotes/author/:author` | Get quotes by author |
| `GET /quotes/tag/:tag` | Get quotes by tag |
| `GET /quotes/:id` | Get quote by ID |
| `GET /health` | Health check |

## 🛠️ Tech Stack

- **NestJS** - Node.js framework
- **TypeScript** - Type safety
- **Swagger** - API documentation
- **Axios** - HTTP client
- **ZenQuotes API** - External quotes source

## 📖 Example Response

```json
{
  "success": true,
  "data": {
    "id": "quote-123",
    "text": "The only way to do great work is to love what you do.",
    "author": "Steve Jobs",
    "category": "motivational"
  },
  "message": "Quote fetched successfully"
}
```

## 🎯 Features

- ✅ Real-time quotes from external API
- ✅ Interactive Swagger documentation
- ✅ Error handling with fallback data
- ✅ Rate limiting protection
- ✅ TypeScript support
- ✅ CORS enabled

## 📁 Project Structure

```
src/
├── main.ts                 # App entry point
├── app.module.ts          # Main module
├── app.controller.ts      # Main controller
└── quotes/               # Quotes module
    ├── quotes.controller.ts
    ├── quotes.service.ts
    └── dto/quote.dto.ts
```

Perfect for beginners learning NestJS, TypeScript, and API development! 🎉