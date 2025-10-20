import pool from '../config/database';
import { StringAnalyzer } from '../utils/stringAnalyzer';
import { StringRecord, QueryFilters } from '../types';

export class StringModel {
  static async create(value: string): Promise<StringRecord> {
    const properties = StringAnalyzer.analyze(value);
    const query = `
      INSERT INTO strings (id, value, length, is_palindrome, unique_characters, word_count, sha256_hash, character_frequency_map)
      VALUES ($1, $2, $3, $4, $5, $6, $7, $8)
      RETURNING *
    `;
    
    const values = [
      properties.sha256_hash,
      value,
      properties.length,
      properties.is_palindrome,
      properties.unique_characters,
      properties.word_count,
      properties.sha256_hash,
      JSON.stringify(properties.character_frequency_map)
    ];

    const result = await pool.query(query, values);
    return this.formatRecord(result.rows[0]);
  }

  static async findByValue(value: string): Promise<StringRecord | null> {
    const query = 'SELECT * FROM strings WHERE value = $1';
    const result = await pool.query(query, [value]);
    return result.rows[0] ? this.formatRecord(result.rows[0]) : null;
  }

  static async findAll(filters: QueryFilters): Promise<StringRecord[]> {
    let query = 'SELECT * FROM strings WHERE 1=1';
    const values: any[] = [];
    let paramCount = 1;

    if (filters.is_palindrome !== undefined) {
      query += ` AND is_palindrome = $${paramCount++}`;
      values.push(filters.is_palindrome);
    }
    if (filters.min_length !== undefined) {
      query += ` AND length >= $${paramCount++}`;
      values.push(filters.min_length);
    }
    if (filters.max_length !== undefined) {
      query += ` AND length <= $${paramCount++}`;
      values.push(filters.max_length);
    }
    if (filters.word_count !== undefined) {
      query += ` AND word_count = $${paramCount++}`;
      values.push(filters.word_count);
    }
    if (filters.contains_character) {
      query += ` AND value LIKE $${paramCount++}`;
      values.push(`%${filters.contains_character}%`);
    }

    query += ' ORDER BY created_at DESC';
    const result = await pool.query(query, values);
    return result.rows.map(row => this.formatRecord(row));
  }

  static async delete(value: string): Promise<boolean> {
    const query = 'DELETE FROM strings WHERE value = $1';
    const result = await pool.query(query, [value]);
    return (result.rowCount ?? 0) > 0;
  }

  private static formatRecord(row: any): StringRecord {
    return {
      id: row.id,
      value: row.value,
      properties: {
        length: row.length,
        is_palindrome: row.is_palindrome,
        unique_characters: row.unique_characters,
        word_count: row.word_count,
        sha256_hash: row.sha256_hash,
        character_frequency_map: typeof row.character_frequency_map === 'string' 
          ? JSON.parse(row.character_frequency_map) 
          : row.character_frequency_map
      },
      created_at: row.created_at.toISOString()
    };
  }
}