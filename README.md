# Wanderlust

A full-stack travel listing application built with Node.js, Express, MongoDB, Passport authentication, Cloudinary image uploads, and MapTiler geocoding.

---

## 🚀 Project Overview

Wanderlust allows users to:

- create travel listings with images
- add location details
- store listings in MongoDB
- write and delete reviews
- authenticate with local user registration and login
- manage sessions via MongoDB
- use geocoding for map-enabled locations
- upload files to Cloudinary

---

## 📦 Key Technologies

- Node.js
- Express
- MongoDB / Mongoose
- Passport.js / Passport-Local-Mongoose
- Cloudinary
- Multer
- MapTiler
- EJS + EJS Mate
- Express Session + Connect-Mongo
- Joi validation

---

## 🧩 Features

- User registration and login
- Authorization for listing ownership
- Create, read, update, delete travel listings
- Upload images directly to Cloudinary
- Add reviews to listings
- Validate listing and review input
- Flash messaging for success/error feedback
- Persistent sessions stored in MongoDB

---

## 📁 Project Structure

- `app.js` — main Express application
- `routes/` — listing, review, and user routing
- `controllers/` — request handling and business logic
- `models/` — Mongoose schemas for listings, users, and reviews
- `views/` — EJS templates for pages
- `public/` — static assets
- `utils/` — custom error wrapper, Cloudinary upload helper
- `middleware.js` — auth and validation middleware
- `cloudConfig.js` — Cloudinary initialization
- `upload.js` — file upload middleware

---

## ⚙️ Installation

1. Clone repository
   ```bash
   git clone <repo-url>
   cd wanderlust
   ```

2. Install dependencies
   ```bash
   npm install
   ```

---

## 🔑 Environment Variables

Create a `.env` file in the project root with:

```env
ATLASDB_URL=<your MongoDB connection string>
SECRET=<your session secret>
MAPTILER_API_KEY=<your MapTiler API key>
CLOUD_NAME=<your Cloudinary cloud name>
CLOUD_API_KEY=<your Cloudinary API key>
CLOUD_API_SECRET=<your Cloudinary API secret>
```

---

## ▶️ Run Locally

```bash
node app.js
```

Then open:

```text
http://localhost:8080
```

---

## 📌 Routes

- `/listings` — all listings
- `/listings/new` — add listing
- `/listings/:id` — view listing
- `/listings/:id/edit` — edit listing
- `/listings/:id/reviews` — add review
- `/signup` — register
- `/login` — login
- `/logout` — logout

---

## 🛠️ Notes

- Listing image uploads use Cloudinary with in-memory Multer storage.
- Location geocoding is handled with MapTiler forward geocoding.
- Sessions are stored in MongoDB using `connect-mongo`.
- Protected routes require login and enforce ownership for edits and deletes.

---

## 📈 Possible Improvements

- Add listing search and filters
- Add user profile pages
- Add map display for listing locations
- Add review ratings
- Add automated tests

---

## 📜 License

ISC
