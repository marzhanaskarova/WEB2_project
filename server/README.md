# ShelfShare
A shared shelf that shows which books can be borrowed.
Team: Marzhan Askarova, Aigerim Karsakbay, Niyalov Erkebulan.

## Run
Node.js 18.11+. Inside `server/`: `npm ci`, then `npm run dev` (or `npm start`). Port 3000, or set `PORT`.
Open http://localhost:3000.

## Endpoints
| Method | Path | Body | Success | Errors |
|---|---|---|---|---|
| GET | /api/books?search=&limit= | none | 200 | 400, 500 |
| GET | /api/books/:id | none | 200 | 400, 404, 500 |
| POST | /api/books | title, author, available | 201 | 400, 500 |
| PUT | /api/books/:id | title, author, available | 200 | 400, 404, 500 |
| DELETE | /api/books/:id | none | 204 | 400, 404, 500 |

## Folders
- `src/routes`: connects URLs to controllers
- `src/controllers`: reads requests and sends responses
- `src/models`: the data array and its functions
- `src/middleware`: logger, validation, error handling

`src/app.js` builds the app; `src/server.js` starts it.

## Example
    curl http://localhost:3000/api/books/1
    {"id":1,"title":"Dune","author":"Frank Herbert","available":true}
