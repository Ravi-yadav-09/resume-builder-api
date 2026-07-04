# Resume Builder

A modern, responsive resume builder application built with React, TypeScript, and Tailwind CSS. Now includes a backend API with MongoDB database.

## Features

- Create professional resumes with ease
- Real-time preview
- Export to PDF
- Responsive design
- Form validation
- Local storage for data persistence
- Backend API for data management
- MongoDB database integration

## Technologies Used

**Frontend:**
- React 18, TypeScript
- Build Tool: Vite
- Styling: Tailwind CSS, shadcn/ui
- PDF Generation: jsPDF, html2canvas
- Routing: React Router
- Forms: React Hook Form, Zod
- State Management: React Query

**Backend:**
- Node.js, Express
- MySQL database
- CORS, Body Parser

## Getting Started

### Prerequisites

- Node.js (v18 or higher)
- MySQL (running locally or cloud instance)
- npm or yarn

### Installation

1. Clone the repository:
   ```bash
   git clone <repository-url>
   cd resume-builder
   ```

2. Install frontend dependencies:
   ```bash
   npm install
   ```

3. Install backend dependencies:
   ```bash
   cd backend
   npm install
   cd ..
   ```

4. Start MySQL and create database:
   ```sql
   CREATE DATABASE resume_builder;
   ```

5. Update backend `.env` with your MySQL credentials if needed

6. Start the backend server:
   ```bash
   cd backend
   npm run dev
   ```

7. In a new terminal, start the frontend:
   ```bash
   npm run dev
   ```

7. Open [http://localhost:8080](http://localhost:8080) in your browser.

### Backend API

The backend runs on http://localhost:5000 and provides RESTful endpoints for resume management.

## Project Structure

```
resume-builder/
├── src/                    # Frontend source
│   ├── components/
│   ├── pages/
│   ├── types/
│   └── utils/
├── backend/                # Backend API
│   ├── models/            # MongoDB schemas
│   ├── routes/            # API routes
│   └── server.js          # Express server
├── public/                 # Static assets
└── package.json
```

## Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Run tests and linting
5. Submit a pull request

## License

This project is licensed under the MIT License.
