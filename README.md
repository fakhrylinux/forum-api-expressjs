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
### 4. Run the server
```bash
npm run start:dev
```
