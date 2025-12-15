# Forum API Backend

## How to use this repository
### 1. Create database with PostgreSQL
### 2. Copy env.example to .env and edit
```bash
cp .env.example .env
```
For `ACCESS_TOKEN_KEY` and `REFRESH_TOKEN_KEY`, you can use Node REPL
```bash
node --eval "console.log(require('crypto').randomBytes(64).toString('hex'));"
```
### 3. Install dependencies
```bash
npm install
```
### 4. Generate prisma code
```bash
npm run generate
```
### 5. Migrate database
```bash
npm run migrate dev
```
### 6. Run the server
```bash
npm run start:dev
```

# Endpoints

## Users
### User Register
Endpoint: POST /users

Request Body :
```json
{
  "username": "john",
  "password": "secret",
  "fullname": "John Doe"
}
```

Response Body Success:
```json
{
  "status": "success",
  "data": {
    "addedUser": {
      "id": "uuid-string",
      "username": "john",
      "fullname": "John Doe"
    }
  }
}
```

Response Body Error:
```json
{
  "status": "fail",
  "message": "error message"
}
```

## Authentications
### User Login
Endpoint: POST /authentications

Request Body :
```json
{
  "username": "john",
  "password": "secret"
}
```

Response Body Success:
```json
{
  "status": "success",
  "data": {
    "accessToken": "jwt-string",
    "refreshToken": "jwt-string"
  }
}
```

Response Body Error:
```json
{
  "status": "fail",
  "message": "error message"
}
```

### Refresh Access Token
Endpoint: PUT /authentications

Request Body :
```json
{
  "refreshToken": "jwt-string"
}
```

Response Body Success:
```json
{
  "status": "success",
  "data": {
    "accessToken": "jwt-string"
  }
}
```

Response Body Error:
```json
{
  "status": "fail",
  "message": "error message"
}
```

### User Logout
Endpoint: DELETE /authentications

Request Body :
```json
{
  "refreshToken": "jwt-string"
}
```

Response Body Success:
```json
{
  "status": "success"
}
```

Response Body Error:
```json
{
  "status": "fail",
  "message": "error message"
}
```

## Threads
### Add Thread
Endpoint: POST /threads

Request Body :
```json
{
  "title": "Thread title",
  "body": "Thread body"
}
```

Response Body Success:
```json
{
  "status": "success",
  "data": {
    "addedThread": {
      "id": "uuid-string",
      "title": "Thread title",
      "owner": "john"
    }
  }
}
```

Response Body Error:
```json
{
  "status": "fail",
  "message": "error message"
}
```

### Get Thread
Endpoint: GET /threads/:threadId

Response Body Success:
```json
{
  "status": "success",
  "data": {
    "thread": {
      "id": "uuid-string",
      "title": "Thread Title",
      "body": "Thread body",
      "date": "2025-08-08T07:52:29.541Z",
      "username": "john",
      "comment": [
        {
          "id": "uuid-string",
          "username": "john",
          "date": "2025-08-08T07:52:29.807Z",
          "content": "some comment"
        },
        {
          "id": "uuid-string",
          "username": "elon",
          "date": "2025-08-08T07:52:29.861Z",
          "content": "some comment"
        }
      ]
    }
  }
}
```

Response Body Error:
```json
{
  "status": "fail",
  "message": "error message"
}
```


## Comments
### Add comment
Endpoint: POST /threads/:threadId/comments

Request Body :
```json
{
  "content": "some comment"
}
```

Response Body Success:
```json
{
  "status": "success",
  "data": {
    "addedComment": {
      "id": "uuid-string",
      "content": "some comment",
      "owner": "john"
    }
  }
}
```

Response Body Error:
```json
{
  "status": "fail",
  "message": "error message"
}
```

### Delete comment
Endpoint: DELETE /threads/:threadId/comments/:commentId

Response Body Success:
```json
{
  "status": "success"
}
```

Response Body Error:
```json
{
  "status": "fail",
  "message": "error message"
}
```
