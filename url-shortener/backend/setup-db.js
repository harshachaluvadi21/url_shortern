import mysql from 'mysql2/promise';
import fs from 'fs';

async function setup() {
  try {
    const connection = await mysql.createConnection({
      host: 'localhost',
      user: 'root',
      password: 'root'
    });

    console.log('Connected to MySQL server.');

    await connection.query('CREATE DATABASE IF NOT EXISTS url_shortener;');
    console.log('Database url_shortener created or already exists.');

    await connection.query('USE url_shortener;');

    const schema = fs.readFileSync('../schema.sql', 'utf8');
    
    // Simple split by ; for multiple statements
    const statements = schema.split(';').filter(stmt => stmt.trim() !== '');
    
    for (let stmt of statements) {
      if (stmt.trim()) {
        await connection.query(stmt);
      }
    }
    
    console.log('Schema executed successfully!');
    process.exit(0);
  } catch (error) {
    console.error('Error setting up database:', error);
    process.exit(1);
  }
}

setup();
