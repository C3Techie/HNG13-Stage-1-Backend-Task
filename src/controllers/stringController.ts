import { Request, Response, NextFunction } from 'express';
import { StringModel } from '../models/stringAnalyzer';
import { NLPParser } from '../utils/nlpParser';

export class StringController {
  static async createString(req: Request, res: Response, next: NextFunction) {
    try {
      const { value } = req.body;

      // Check if string already exists
      const existing = await StringModel.findByValue(value);
      if (existing) {
        return res.status(409).json({ error: 'String already exists in the system' });
      }

      const record = await StringModel.create(value);
      res.status(201).json(record);
    } catch (error) {
      next(error);
    }
  }

  static async getString(req: Request, res: Response, next: NextFunction) {
    try {
      const { string_value } = req.params;
      // Decode URL-encoded string
      const decodedValue = decodeURIComponent(string_value);
      const record = await StringModel.findByValue(decodedValue);

      if (!record) {
        return res.status(404).json({ error: 'String does not exist in the system' });
      }

      res.status(200).json(record);
    } catch (error) {
      next(error);
    }
  }

  static async getAllStrings(req: Request, res: Response, next: NextFunction) {
    try {
      const filters: any = {};

      // Validate is_palindrome
      if (req.query.is_palindrome !== undefined) {
        const isPalindromeValue = req.query.is_palindrome as string;
        if (isPalindromeValue !== 'true' && isPalindromeValue !== 'false') {
          return res.status(400).json({ error: 'Invalid query parameter values or types' });
        }
        filters.is_palindrome = isPalindromeValue === 'true';
      }

      // Validate min_length
      if (req.query.min_length) {
        const minLength = parseInt(req.query.min_length as string);
        if (isNaN(minLength) || minLength < 0) {
          return res.status(400).json({ error: 'Invalid query parameter values or types' });
        }
        filters.min_length = minLength;
      }

      // Validate max_length
      if (req.query.max_length) {
        const maxLength = parseInt(req.query.max_length as string);
        if (isNaN(maxLength) || maxLength < 0) {
          return res.status(400).json({ error: 'Invalid query parameter values or types' });
        }
        filters.max_length = maxLength;
      }

      // Validate word_count
      if (req.query.word_count) {
        const wordCount = parseInt(req.query.word_count as string);
        if (isNaN(wordCount) || wordCount < 0) {
          return res.status(400).json({ error: 'Invalid query parameter values or types' });
        }
        filters.word_count = wordCount;
      }

      // Validate contains_character
      if (req.query.contains_character) {
        const containsChar = req.query.contains_character as string;
        if (containsChar.length !== 1) {
          return res.status(400).json({ error: 'Invalid query parameter values or types' });
        }
        filters.contains_character = containsChar;
      }

      const data = await StringModel.findAll(filters);
      res.status(200).json({
        data,
        count: data.length,
        filters_applied: filters
      });
    } catch (error) {
      next(error);
    }
  }

  static async filterByNaturalLanguage(req: Request, res: Response, next: NextFunction) {
    try {
      const query = req.query.query as string;

      if (!query) {
        return res.status(400).json({ error: 'Query parameter is required' });
      }

      const filters = NLPParser.parse(query);
      
      // Check if any filters were parsed
      if (Object.keys(filters).length === 0) {
        return res.status(400).json({ error: 'Unable to parse natural language query' });
      }

      // Check for conflicting filters
      if (filters.min_length !== undefined && filters.max_length !== undefined) {
        if (filters.min_length > filters.max_length) {
          return res.status(422).json({ error: 'Query parsed but resulted in conflicting filters' });
        }
      }

      const data = await StringModel.findAll(filters);

      // Build parsed_filters with word_count first, then is_palindrome, then the rest
      const orderedFilters: Record<string, any> = {};
      if (typeof filters.word_count !== 'undefined') {
        orderedFilters.word_count = filters.word_count;
      }
      if (typeof filters.is_palindrome !== 'undefined') {
        orderedFilters.is_palindrome = filters.is_palindrome;
      }
      for (const key of Object.keys(filters)) {
        if (key !== 'word_count' && key !== 'is_palindrome') {
          orderedFilters[key] = (filters as any)[key];
        }
      }

      res.status(200).json({
        data,
        count: data.length,
        interpreted_query: {
          original: query,
          parsed_filters: orderedFilters
        }
      });
    } catch (error) {
      next(error);
    }
  }

  static async deleteString(req: Request, res: Response, next: NextFunction) {
    try {
      const { string_value } = req.params;
      // Decode URL-encoded string
      const decodedValue = decodeURIComponent(string_value);
      const deleted = await StringModel.delete(decodedValue);

      if (!deleted) {
        return res.status(404).json({ error: 'String does not exist in the system' });
      }

      res.status(204).send();
    } catch (error) {
      next(error);
    }
  }
}