import mysql from 'mysql2';
import dotenv from 'dotenv';

// done with the help of Claude AI  

dotenv.config();
console.log('DB_HOST:', process.env.DB_HOST);

const db = mysql.createConnection({
  host: process.env.DB_HOST,
  user: process.env.DB_USER,
  password: process.env.DB_PASSWORD,
  database: process.env.DB_NAME,
});

db.connect((err) => {
  if (err) {
    console.error('Database connection failed:', err);
    return;
  }
  console.log('Connected to MySQL database');
});

export default db;