import crypto from 'crypto';
import { StringProperties } from '../types';

export class StringAnalyzer {
  static analyze(value: string): StringProperties {
    return {
      length: this.calculateLength(value),
      is_palindrome: this.isPalindrome(value),
      unique_characters: this.countUniqueCharacters(value),
      word_count: this.countWords(value),
      sha256_hash: this.generateHash(value),
      character_frequency_map: this.getCharacterFrequency(value)
    };
  }

  private static calculateLength(str: string): number {
    // Count all characters including spaces
    return str.length;
  }

  private static isPalindrome(str: string): boolean {
    const cleaned = str.toLowerCase().replace(/[^a-z0-9]/g, '');
    return cleaned === cleaned.split('').reverse().join('');
  }

  private static countUniqueCharacters(str: string): number {
    // Filter out all whitespace characters
    const charsWithoutSpaces = str.replace(/\s/g, '');
    return new Set(charsWithoutSpaces).size;
  }

  private static countWords(str: string): number {
    return str.trim().split(/\s+/).filter(word => word.length > 0).length;
  }

  private static generateHash(str: string): string {
    return crypto.createHash('sha256').update(str).digest('hex');
  }

  private static getCharacterFrequency(str: string): Record<string, number> {
    const frequency: Record<string, number> = {};
    const order: string[] = [];
    for (const char of str) {
      // Skip all whitespace characters
      if (/\s/.test(char)) {
        continue;
      }
      if (!(char in frequency)) {
        order.push(char);
      }
      frequency[char] = (frequency[char] || 0) + 1;
    }
    // Build an object with keys in order of first appearance
    const orderedFrequency: Record<string, number> = {};
    for (const char of order) {
      orderedFrequency[char] = frequency[char];
    }
    return orderedFrequency;
  }
}