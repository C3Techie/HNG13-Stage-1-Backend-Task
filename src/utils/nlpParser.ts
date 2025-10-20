import { QueryFilters } from '../types';

export class NLPParser {
  static parse(query: string): QueryFilters {
    const filters: QueryFilters = {};
    const lowerQuery = query.toLowerCase();

    // Palindrome detection
    if (lowerQuery.includes('palindrome') || lowerQuery.includes('palindromic')) {
      filters.is_palindrome = true;
    }

    // Word count detection
    if (lowerQuery.includes('single word')) {
      filters.word_count = 1;
    }
    const wordCountMatch = lowerQuery.match(/(\d+)\s*words?/);
    if (wordCountMatch) {
      filters.word_count = parseInt(wordCountMatch[1]);
    }

    // Length detection
    const longerThanMatch = lowerQuery.match(/longer than (\d+)/);
    if (longerThanMatch) {
      filters.min_length = parseInt(longerThanMatch[1]) + 1;
    }
    const shorterThanMatch = lowerQuery.match(/shorter than (\d+)/);
    if (shorterThanMatch) {
      filters.max_length = parseInt(shorterThanMatch[1]) - 1;
    }

    // Character detection
    const containsMatch = lowerQuery.match(/contain(?:s|ing)?\s+(?:the\s+)?(?:letter\s+)?([a-z])/);
    if (containsMatch) {
      filters.contains_character = containsMatch[1];
    }

    // Vowel detection
    if (lowerQuery.includes('first vowel')) {
      filters.contains_character = 'a';
    }

    return filters;
  }
}