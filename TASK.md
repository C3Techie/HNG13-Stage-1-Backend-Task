🧙‍♂️ Backend Wizards — Stage 1 Task

String Analyzer Service

Welcome to Stage 1!
Your mission is to build a RESTful API that analyzes strings and computes several useful properties. This task tests your ability to design clean APIs, perform data processing, validate inputs, and return structured JSON responses.


---

🎯 What Your Service Should Do

For every string analyzed, compute and store the following:

length — total number of characters

is_palindrome — checks if the string reads the same backward (case-insensitive)

unique_characters — number of distinct characters

word_count — number of whitespace-separated words

sha256_hash — SHA-256 hash used as unique identifier

character_frequency_map — dictionary showing count of each character



---

📌 Endpoints to Implement


---

### 1. Create / Analyze String

POST /strings
Content-Type: application/json

Request Body

{
  "value": "string to analyze"
}

Success Response — 201 Created

{
  "id": "sha256_hash_value",
  "value": "string to analyze",
  "properties": {
    "length": 17,
    "is_palindrome": false,
    "unique_characters": 12,
    "word_count": 3,
    "sha256_hash": "abc123...",
    "character_frequency_map": {
      "s": 2,
      "t": 3,
      "r": 2
    }
  },
  "created_at": "2025-08-27T10:00:00Z"
}

Error Responses

409 Conflict — String already exists

400 Bad Request — Missing/invalid "value"

422 Unprocessable Entity — "value" must be a string



---

### 2. Get a Specific String

GET /strings/{string_value}

Success Response — 200 OK

{
  "id": "sha256_hash_value",
  "value": "requested string",
  "properties": { /* same as above */ },
  "created_at": "2025-08-27T10:00:00Z"
}

Error Response

404 Not Found — String not found



---

### 3. Get All Strings (With Filtering)

GET /strings?is_palindrome=true&min_length=5&max_length=20&word_count=2&contains_character=a

Success Response — 200 OK

{
  "data": [
    {
      "id": "hash1",
      "value": "string1",
      "properties": { /* ... */ },
      "created_at": "2025-08-27T10:00:00Z"
    }
  ],
  "count": 15,
  "filters_applied": {
    "is_palindrome": true,
    "min_length": 5,
    "max_length": 20,
    "word_count": 2,
    "contains_character": "a"
  }
}

Supported Query Parameters

is_palindrome — boolean

min_length — integer

max_length — integer

word_count — integer

contains_character — single character string


Error Response

400 Bad Request — Invalid or unsupported query params



---

### 4. Natural Language Filtering

GET /strings/filter-by-natural-language?query=your+phrase+here

This endpoint should interpret human language queries and convert them into filters.

Example Success Response — 200 OK

{
  "data": [],
  "count": 3,
  "interpreted_query": {
    "original": "all single word palindromic strings",
    "parsed_filters": {
      "word_count": 1,
      "is_palindrome": true
    }
  }
}

Example Queries You Must Support

Query	Parsed Filters

"all single word palindromic strings"	word_count=1, is_palindrome=true
"strings longer than 10 characters"	min_length=11
"palindromic strings that contain the first vowel"	is_palindrome=true, contains_character=a
"strings containing the letter z"	contains_character=z


Error Responses

400 Bad Request — Query cannot be interpreted

422 Unprocessable Entity — Parsed but results conflict



---

### 5. Delete String

DELETE /strings/{string_value}

Success Response — 204 No Content

Error Response

404 Not Found — String not found



---

🏗️ Expected Project Structure (Guideline Only)

project/
│── src/
│   ├── controllers/
│   ├── services/
│   ├── routes/
│   ├── utils/
│   └── database/
│── tests/
│── README.md
└── package.json (or equivalent)


---

🧪 Key Requirements

Follow proper JSON response formatting

Validate all inputs

Store analyzed strings persistently

Ensure all computed properties are accurate

Support advanced filtering logic

Make the README clean and clear (setup + run instructions)

