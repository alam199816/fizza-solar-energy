# Fizza backend (Express + SQLite)

## First-time setup
    cd backend
    npm install
    copy .env.example .env        (Windows)   |   cp .env.example .env   (Mac/Linux)
    notepad .env                  -> change JWT_SECRET, ADMIN_EMAIL and ADMIN_PASSWORD
    npm run dev                   -> http://localhost:5000

On the first start the database file (backend/data/fizza.db) and the first admin are created automatically.

## Folders
- server.js            starts the server
- src/db.js            database tables + default settings + first admin
- src/routes/public.js  what website visitors can read, and the enquiry/complaint forms
- src/routes/auth.js    admin login and password change
- src/routes/admin.js   everything the admin can change (needs login)
- src/middleware.js     login check and file-upload rules
- uploads/             uploaded photos and videos
- data/                the database file (back this up!)

## Backups
Copy `backend/data/fizza.db` and the `backend/uploads` folder.

## Going live later (Phase 7)
Uploads and the database live on the server's disk, so host it where the disk is kept (a VPS, or a Render/Railway disk).
To use MySQL or cloud image storage, only `src/db.js` and `src/middleware.js` need to change.
