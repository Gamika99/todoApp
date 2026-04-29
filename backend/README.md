# TODO App Backend

## Setup
1. Install dependencies: `npm install`
2. Create `.env` file with `MONGODB_URI` and `PORT`
3. Run `npm run dev` for development

## API Endpoints
- GET /api/todos - Get all todos
- POST /api/todos - Create todo
- PUT /api/todos/:id - Update todo
- PATCH /api/todos/:id/done - Toggle done status
- DELETE /api/todos/:id - Delete todo

## Technologies
- Node.js, Express.js
- MongoDB with Mongoose
- CORS for frontend connection