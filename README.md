# String Analyzer API

A RESTful API service that analyzes strings and stores their computed properties including length, palindrome detection, character frequency, word count, and SHA-256 hash.

## 🚀 Features

- **String Analysis**: Automatically computes multiple properties for each string
- **Palindrome Detection**: Case-insensitive palindrome checking
- **Character Frequency Mapping**: Tracks occurrence of each character
- **SHA-256 Hashing**: Unique identification for each string
- **Advanced Filtering**: Query strings by multiple parameters
- **Natural Language Queries**: Filter using plain English phrases
- **PostgreSQL Database**: Persistent storage with indexed queries

## 🛠️ Tech Stack

- **Runtime**: Node.js (v18+)
- **Framework**: Express.js
- **Language**: TypeScript
- **Database**: PostgreSQL (v14+)
- **Security**: Helmet.js, CORS

## 📋 Prerequisites

Before running this project locally, ensure you have:

- **Node.js** (v18 or higher) - [Download here](https://nodejs.org/)
- **PostgreSQL** (v14 or higher) - [Download here](https://www.postgresql.org/download/)
- **npm** or **yarn** package manager
- **Git** (for cloning the repository)

## 🔧 Local Setup Instructions

### 1. Clone the Repository

```bash
git clone https://github.com/C3Techie/HNG13-Stage-1-Backend-Task.git
cd HNG13-Stage-1-Backend-Task
```

### 2. Install Dependencies

```bash
npm install
```

**Dependencies installed:**
- `express` - Web framework
- `pg` - PostgreSQL client
- `typescript` - TypeScript compiler
- `dotenv` - Environment variable management
- `cors` - Cross-Origin Resource Sharing
- `helmet` - Security middleware
- `express-validator` - Request validation
- `ts-node` - TypeScript execution
- `nodemon` - Development auto-reload

### 3. Setup PostgreSQL Database

#### Create Database
```bash
# Connect to PostgreSQL
psql -U postgres

# Create database
CREATE DATABASE string_analyzer;

# Exit psql
\q
```

#### Initialize Database Schema
```bash
psql -U postgres -d string_analyzer -f src/database/schema.sql
```

This creates the `strings` table with proper indexes for optimal query performance.

### 4. Configure Environment Variables

Create a `.env` file in the root directory:

```bash
cp .env.example .env
```

Edit `.env` with your configuration:

```env
PORT=3000
DATABASE_URL=postgresql://postgres:yourpassword@localhost:5432/string_analyzer
NODE_ENV=development
```

**Environment Variables:**
- `PORT` - Server port (default: 3000)
- `DATABASE_URL` - PostgreSQL connection string
- `NODE_ENV` - Environment mode (development/production)

### 5. Run the Application

#### Development Mode (with auto-reload)
```bash
npm run dev
```

#### Production Mode
```bash
npm run build
npm start
```

The server will start at `http://localhost:3000`

## 📚 API Documentation

### Base URL
- **Local**: `http://localhost:3000`
- **Production**: `https://your-app-name.herokuapp.com`

### Endpoints

#### 1. Create/Analyze String
**POST** `/strings`

Analyzes a string and stores its properties.

**Request:**
```json
{
  "value": "string to analyze"
}
```

**Success Response (201 Created):**
```json
{
  "id": "94b4087035c47dc5ec70499327758a792a6a4db132313a67143ec61dc489c33f",
  "value": "string to analyze",
  "properties": {
    "length": 17,
    "is_palindrome": false,
    "unique_characters": 12,
    "word_count": 3,
    "sha256_hash": "94b4087035c47dc5ec70499327758a792a6a4db132313a67143ec61dc489c33f",
    "character_frequency_map": {
      "s": 1,
      "t": 2,
      "r": 1,
      "i": 1,
      "n": 2,
      "g": 1,
      "o": 1,
      "a": 2,
      "l": 1,
      "y": 1,
      "z": 1,
      "e": 1
    }
  },
  "created_at": "2025-10-20T14:21:07.806Z"
}
```

**Error Responses:**
- `400 Bad Request` - Missing "value" field
- `409 Conflict` - String already exists
- `422 Unprocessable Entity` - Invalid data type for "value"

---

#### 2. Get Specific String
**GET** `/strings/{string_value}`

Retrieves a specific string by its value.

**Example:**
```bash
GET /strings/string%20to%20analyze
```

**Success Response (200 OK):**
```json
{
  "id": "94b4087035c47dc5ec70499327758a792a6a4db132313a67143ec61dc489c33f",
  "value": "string to analyze",
  "properties": {
    "length": 17,
    "is_palindrome": false,
    "unique_characters": 12,
    "word_count": 3,
    "sha256_hash": "94b4087035c47dc5ec70499327758a792a6a4db132313a67143ec61dc489c33f",
    "character_frequency_map": {
      "s": 1,
      "t": 2,
      "r": 1,
      "i": 1,
      "n": 2,
      "g": 1,
      "o": 1,
      "a": 2,
      "l": 1,
      "y": 1,
      "z": 1,
      "e": 1
    }
  },
  "created_at": "2025-10-20T14:21:07.806Z"
}
```

**Error Response:**
- `404 Not Found` - String does not exist

---

#### 3. Get All Strings with Filtering
**GET** `/strings`

Retrieves all strings with optional filters.

**Query Parameters:**
- `is_palindrome` - boolean (true/false)
- `min_length` - integer (minimum string length)
- `max_length` - integer (maximum string length)
- `word_count` - integer (exact word count)
- `contains_character` - string (single character)

**Example:**
```bash
GET /strings?is_palindrome=true&min_length=5&word_count=1
```

**Success Response (200 OK):**
```json
{
  "data": [
    {
      "id": "hash1",
      "value": "racecar",
      "properties": { ... },
      "created_at": "2025-10-20T11:36:19.386Z"
    }
  ],
  "count": 1,
  "filters_applied": {
    "is_palindrome": true,
    "min_length": 5,
    "word_count": 1
  }
}
```

---

#### 4. Natural Language Filtering
**GET** `/strings/filter-by-natural-language`

Filter strings using natural language queries.

**Query Parameter:**
- `query` - Natural language string

**Supported Queries:**
- "all single word palindromic strings"
- "strings longer than 10 characters"
- "strings containing the letter z"
- "palindromic strings that contain the first vowel"

**Example:**
```bash
GET /strings/filter-by-natural-language?query=single%20word%20palindromic%20strings
```

**Success Response (200 OK):**
```json
{
  "data": [ ... ],
  "count": 3,
  "interpreted_query": {
    "original": "single word palindromic strings",
    "parsed_filters": {
      "word_count": 1,
      "is_palindrome": true
    }
  }
}
```

**Error Response:**
- `400 Bad Request` - Unable to parse query

---

#### 5. Delete String
**DELETE** `/strings/{string_value}`

Deletes a specific string.

**Example:**
```bash
DELETE /strings/string%20to%20analyze
```

**Success Response:**
- `204 No Content` - Empty response

**Error Response:**
- `404 Not Found` - String does not exist

---

## 🧪 Testing the API

### Using cURL

```bash
# Create a string
curl -X POST http://localhost:3000/strings \
  -H "Content-Type: application/json" \
  -d '{"value":"string to analyze"}'

# Get a specific string
curl "http://localhost:3000/strings/string%20to%20analyze"

# Get all strings with filters
curl "http://localhost:3000/strings?min_length=15&word_count=3"

# Natural language query
curl "http://localhost:3000/strings/filter-by-natural-language?query=strings%20containing%20the%20letter%20z"

# Delete a string
curl -X DELETE 'http://localhost:3000/strings/string%20to%20analyze'
```

### Using Postman

1. Import the API endpoints
2. Set base URL to `http://localhost:3000`
3. Test each endpoint with different payloads

## 🚢 Deployment

### Heroku Deployment

1. **Create Heroku App**
```bash
heroku login
heroku create your-app-name
```

2. **Add PostgreSQL**
```bash
heroku addons:create heroku-postgresql:essential-0
```

3. **Initialize Database**
```bash
heroku pg:psql < src/database/schema.sql
```

4. **Deploy**
```bash
git push heroku main
```

5. **Verify**
```bash
heroku logs --tail
heroku open
```

## 📁 Project Structure

```
HNG13-Stage-1-Backend-Task/
├── src/
│   ├── config/
│   │   └── database.ts          # PostgreSQL connection
│   ├── controllers/
│   │   └── stringController.ts  # Request handlers
│   ├── database/
│   │   └── schema.sql           # Database schema
│   ├── middleware/
│   │   ├── errorHandler.ts      # Error handling
│   │   └── validators.ts        # Request validation
│   ├── models/
│   │   └── stringAnalyzer.ts    # Database operations
│   ├── routes/
│   │   └── stringRoutes.ts      # API routes
│   ├── types/
│   │   └── index.ts             # TypeScript interfaces
│   ├── utils/
│   │   ├── stringAnalyzer.ts    # String analysis logic
│   │   └── nlpParser.ts         # Natural language parser
│   └── app.ts                   # Application entry point
├── .env                         # Environment variables
├── .env.example                 # Environment template
├── .gitignore                   # Git ignore rules
├── Procfile                     # Heroku process file
├── package.json                 # Dependencies
├── tsconfig.json                # TypeScript config
└── README.md                    # This file
```

## 🔒 Security Features

- **Helmet.js**: Sets secure HTTP headers
- **CORS**: Configured for cross-origin requests
- **Input Validation**: Validates all request payloads
- **SQL Injection Protection**: Uses parameterized queries
- **Environment Variables**: Sensitive data stored securely

## 🐛 Troubleshooting

### Database Connection Issues
```bash
# Check if PostgreSQL is running
pg_isready

# Verify database exists
psql -U postgres -l | grep string_analyzer

# Test connection
psql -U postgres -d string_analyzer
```

### Port Already in Use
```bash
# Change PORT in .env file
PORT=3001
```

### TypeScript Compilation Errors
```bash
# Clean build
rm -rf dist
npm run build
```

## 📝 Notes

- All string comparisons for palindrome detection are case-insensitive
- SHA-256 hash is used as the primary identifier
- Character frequency excludes spaces from the map
- Spaces are counted in the total length
- Word count splits by whitespace only
- Database uses TEXT for efficient character frequency storage with preserved key order
- Unique characters count excludes spaces

## 👤 Author

**Chris** (C3Techie)

## 📄 License

This project is part of the HNG Internship Stage 1 Backend Task.

## 🔗 Links

- **Live API**: https://your-app-name.herokuapp.com
- **GitHub Repository**: https://github.com/C3Techie/HNG13-Stage-1-Backend-Task
- **HNG Internship**: [Learn more](https://hng.tech/internship)

---

Built with ❤️ for HNG13 Internship