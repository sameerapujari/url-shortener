
# URL Shortener

A backend URL shortening service built using Node.js, Express.js and MySQL.

The application converts long URLs into shorter, unique links and redirects users to their original destinations. It also tracks the number of times each shortened URL is accessed.

## Features

- Generate unique short URLs.
- Redirect short URLs to their original destinations.
- Store URL mappings in MySQL.
- Track the number of clicks.
- Retrieve URL statistics.
- Validate URL input.
- Handle invalid URLs and missing records.
- Use parameterized SQL queries.
- Manage database connections using a connection pool.

## Tech Stack

- JavaScript
- Node.js
- Express.js
- MySQL
- mysql2
- dotenv

## Project Structure

```text
url-shortener/
├── config/
│   └── db.js
├── controllers/
│   └── urlController.js
├── database/
│   └── schema.sql
├── routes/
│   └── urlRoutes.js
├── services/
│   └── urlService.js
├── .env.example
├── .gitignore
├── package.json
└── server.js
```

## Installation

### 1. Clone the repository

```bash
git clone YOUR_REPOSITORY_URL
cd url-shortener
```

### 2. Install dependencies

```bash
npm install
```

### 3. Configure MySQL

Create the database and table by executing:

```text
database/schema.sql
```

### 4. Configure environment variables

Create a `.env` file using `.env.example` as a reference.

Update the database credentials and base URL.

### 5. Start the application

Development:

```bash
npm run dev
```

Production-style start:

```bash
npm start
```

The server runs at:

http://localhost:3000

## API Endpoints

### 1. Create a Short URL

POST /api/urls

Request body:

```json
{
  "originalUrl": "https://www.google.com"
}
```

Returns the generated short URL.

### 2. Redirect to Original URL

GET /:shortCode

Redirects the user to the original URL using HTTP 302.

### 3. Get URL Statistics

GET /api/urls/:shortCode/stats

Returns the original URL, short code, click count and creation timestamp.

### 4. Health Check

GET /health

Checks whether the API is running.

## Database Design

The application uses a MySQL table named `urls`.

| Column | Description |
|---|---|
| id | Primary key |
| original_url | Original destination |
| short_code | Unique generated code |
| clicks | Number of redirects |
| created_at | Creation timestamp |

## Future Improvements

- User authentication.
- Custom short codes.
- URL expiration.
- Rate limiting.
- Redis caching.
- Automated tests.
- Deployment and monitoring.

## License

MIT
