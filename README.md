# Mad Minutes
This is a proof of concept on creating a multiplayer mad minute game

# Prerequisites
This program will require npm to be installed and will use the express library


# Setup
Requires Node.js 20.19 or newer (needed by the mongodb 7 driver).

1. Run `npm install`.
2. Copy `sample.env` to `.env` and set `DBCONNECTION` to a MongoDB connection string (the app uses the `Mad-Minutes` database and its `problem-sets` collection). `PORT` is optional and defaults to 3000.
3. Run `node app.js`.

# Endpoints
- `GET /make-problem-set?size=N` generates and stores a problem set and appends its `id:` to the response (`size` is clamped to 1-100, default 30).
- `GET /set?id=<id>` returns the stored problem set.
- `GET /solutions?id=<id>` returns the answers for a stored problem set.
- `GET /?id=<id>` serves the game page.

Invalid ids return 400, unknown ids 404, and database failures 500 (JSON `{ "error": ... }`).
