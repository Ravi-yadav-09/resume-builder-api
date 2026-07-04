# Resume Builder Backend

This is the backend API for the Resume Builder application using MySQL database.

## Setup

1. Install dependencies:
   ```bash
   cd backend
   npm install
   ```

2. Make sure MySQL is running and create a database:
   ```sql
   CREATE DATABASE resume_builder;
   ```

3. Update `.env` file with your MySQL credentials:
   ```
   DB_HOST=localhost
   DB_USER=your_username
   DB_PASSWORD=your_password
   DB_NAME=resume_builder
   PORT=5000
   ```

4. Start the server:
   ```bash
   npm run dev  # for development with nodemon
   # or
   npm start    # for production
   ```

The server will run on http://localhost:5000

## Database Schema

The application creates the following table automatically:

```sql
CREATE TABLE resumes (
  id INT AUTO_INCREMENT PRIMARY KEY,
  personal_info JSON,
  education JSON,
  experience JSON,
  projects JSON,
  skills JSON,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);
```

## API Endpoints

- `GET /api/resumes` - Get all resumes
- `GET /api/resumes/:id` - Get single resume
- `POST /api/resumes` - Create new resume
- `PUT /api/resumes/:id` - Update resume
- `DELETE /api/resumes/:id` - Delete resume

## Environment Variables

- `DB_HOST` - MySQL host (default: localhost)
- `DB_USER` - MySQL username (default: root)
- `DB_PASSWORD` - MySQL password
- `DB_NAME` - Database name (default: resume_builder)
- `PORT` - Server port (default: 5000)