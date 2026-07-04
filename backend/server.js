const express = require('express');
const mysql = require('mysql2');
const cors = require('cors');
const bodyParser = require('body-parser');
require('dotenv').config();

const app = express();
const PORT = process.env.PORT || 5000;

// Middleware
app.use(cors());
app.use(bodyParser.json());

// MySQL connection
const db = mysql.createConnection({
  host: process.env.DB_HOST || 'localhost',
  user: process.env.DB_USER || 'root',
  password: process.env.DB_PASSWORD || '',
  database: process.env.DB_NAME || 'resume_builder',
});

db.connect((err) => {
  if (err) {
    console.error('MySQL connection failed:', err);
    return;
  }
  console.log('MySQL connected');
});

// Create tables if they don't exist
const createTables = () => {
  const queries = [
    `CREATE TABLE IF NOT EXISTS resumes (
      id INT AUTO_INCREMENT PRIMARY KEY,
      personal_info JSON,
      education JSON,
      experience JSON,
      projects JSON,
      skills JSON,
      created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
    )`
  ];

  queries.forEach(query => {
    db.query(query, (err) => {
      if (err) console.error('Error creating table:', err);
    });
  });
};

createTables();

// Routes
app.use('/api/resumes', require('./routes/resumes')(db));

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});