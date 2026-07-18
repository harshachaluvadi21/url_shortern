import pool from '../config/db.js';

export const urlModel = {
  async createUrl(originalUrl, shortCode) {
    const [result] = await pool.execute(
      'INSERT INTO urls (original_url, short_code) VALUES (?, ?)',
      [originalUrl, shortCode]
    );
    return result;
  },

  async findByShortCode(shortCode) {
    const [rows] = await pool.execute(
      'SELECT * FROM urls WHERE short_code = ?',
      [shortCode]
    );
    return rows[0];
  },

  async findById(id) {
    const [rows] = await pool.execute(
      'SELECT * FROM urls WHERE id = ?',
      [id]
    );
    return rows[0];
  },

  async incrementClicks(id) {
    const [result] = await pool.execute(
      'UPDATE urls SET clicks = clicks + 1 WHERE id = ?',
      [id]
    );
    return result;
  },

  async getAllUrls() {
    const [rows] = await pool.execute(
      'SELECT * FROM urls ORDER BY created_at DESC'
    );
    return rows;
  },

  async updateUrl(id, originalUrl) {
    const [result] = await pool.execute(
      'UPDATE urls SET original_url = ? WHERE id = ?',
      [originalUrl, id]
    );
    return result;
  },

  async deleteUrl(id) {
    const [result] = await pool.execute(
      'DELETE FROM urls WHERE id = ?',
      [id]
    );
    return result;
  }
};
