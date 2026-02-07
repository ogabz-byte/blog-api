# Blog API — Nobzo Technical Evaluation

This is a simple Blog REST API 

The goal of this project is to demonstrate backend fundamentals like authentication, data relationships, filtering, pagination, and clean API structure using Node.js, Express, and MongoDB.

---

## What this API can do

Users can:
- Register and log in
- Create blog posts
- Save posts as draft or publish them
- Update their own posts
- Soft delete their posts

Public users can:
- View published posts only

The API also supports:
- Pagination
- Search (title or content)
- Filtering by tag, author, and status
- Slug generation from post titles
- JWT authentication
- Centralized error handling

---

## Tech Stack

- Node.js
- Express.js
- MongoDB (Atlas)
- Mongoose
- JWT
- bcrypt

---

## How to run the project

Clone the repository:

git clone <repo-url>
cd blog-api


Install dependencies:


Create a `.env` file using `.env.example`:
MONGODB_URI=
JWT_SECRET=
PORT=5000


Run the server:
npm run dev


---

## Sample Endpoints

Register user:
POST /api/auth/register


Login:
POST /api/auth/login


Create post:
POST /api/posts


Get posts:
GET /api/posts


Update post:
PUT /api/posts/:id


Delete post:
DELETE /api/posts/:id


---

## Notes

Passwords are hashed before saving.  
Posts are soft-deleted using `deletedAt`.  
Only post authors can update or delete their posts.  
Draft posts are only visible to their owners.