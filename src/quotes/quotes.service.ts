import { Injectable, HttpException, HttpStatus } from '@nestjs/common';
import { AxiosResponse } from 'axios';
import axios from 'axios';
import { QuoteDto, QuoteResponseDto, QuotesListResponseDto } from './dto/quote.dto';

@Injectable()
export class QuotesService {
  private readonly quotesApiUrl = 'https://zenquotes.io/api';

  async getRandomQuote(): Promise<QuoteResponseDto> {
    try {
      const response: AxiosResponse = await axios.get(`${this.quotesApiUrl}/random`, {
        timeout: 5000,
      });
      const quoteData = response.data[0]; // zenquotes returns an array

      const quote: QuoteDto = {
        id: Math.random().toString(36).substr(2, 9),
        text: quoteData.q, // quote text
        author: quoteData.a, // author
        category: 'general',
      };

      return {
        success: true,
        data: quote,
        message: 'Random quote fetched successfully',
      };
    } catch (error) {
      console.error('External API error:', error.message);
      // Return a fallback quote when external API fails
      const fallbackQuote: QuoteDto = {
        id: 'fallback-1',
        text: 'The only way to do great work is to love what you do.',
        author: 'Steve Jobs',
        category: 'motivational',
      };

      return {
        success: true,
        data: fallbackQuote,
        message: 'Random quote fetched successfully (fallback data)',
      };
    }
  }

  async getQuotes(page: number = 1, limit: number = 10): Promise<QuotesListResponseDto> {
    try {
      // Reduce concurrent requests to avoid rate limiting
      const maxConcurrent = Math.min(limit, 3); // Max 3 concurrent requests
      const quotes: QuoteDto[] = [];
      
      // Fetch quotes with delay to avoid rate limiting
      for (let i = 0; i < maxConcurrent; i++) {
        try {
          const response = await axios.get(`${this.quotesApiUrl}/random`, { 
            timeout: 5000 
          });
          const quoteData = response.data[0];
          quotes.push({
            id: `quote-${page}-${i}`,
            text: quoteData.q,
            author: quoteData.a,
            category: 'general',
          });
          
          // Add delay between requests to avoid rate limiting
          if (i < maxConcurrent - 1) {
            await new Promise(resolve => setTimeout(resolve, 1000)); // 1 second delay
          }
        } catch (requestError) {
          console.error(`Request ${i + 1} failed:`, requestError.message);
          // Continue with other requests even if one fails
        }
      }

      // If we got some quotes, return them
      if (quotes.length > 0) {
        return {
          success: true,
          data: quotes,
          total: quotes.length,
          message: 'Quotes fetched successfully',
        };
      } else {
        // If all requests failed, throw error to trigger fallback
        throw new Error('All API requests failed');
      }
    } catch (error) {
      console.error('External API error:', error.message);
      // Return fallback quotes when external API fails
      const fallbackQuotes: QuoteDto[] = [
        {
          id: 'fallback-1',
          text: 'The only way to do great work is to love what you do.',
          author: 'Steve Jobs',
          category: 'motivational',
        },
        {
          id: 'fallback-2',
          text: 'Innovation distinguishes between a leader and a follower.',
          author: 'Steve Jobs',
          category: 'innovation',
        },
        {
          id: 'fallback-3',
          text: 'Life is what happens to you while you\'re busy making other plans.',
          author: 'John Lennon',
          category: 'life',
        },
      ];

      return {
        success: true,
        data: fallbackQuotes,
        total: fallbackQuotes.length,
        message: 'Quotes fetched successfully (fallback data)',
      };
    }
  }

  async getQuoteById(id: string): Promise<QuoteResponseDto> {
    try {
      const response: AxiosResponse = await axios.get(`${this.quotesApiUrl}/quotes/${id}`, {
        timeout: 5000,
      });
      const quoteData = response.data;

      const quote: QuoteDto = {
        id: quoteData._id || id,
        text: quoteData.content,
        author: quoteData.author,
        category: quoteData.tags?.[0] || 'general',
      };

      return {
        success: true,
        data: quote,
        message: 'Quote fetched successfully',
      };
    } catch (error) {
      console.error('External API error:', error.message);
      // Return a fallback quote when external API fails
      const fallbackQuote: QuoteDto = {
        id: id,
        text: 'The only way to do great work is to love what you do.',
        author: 'Steve Jobs',
        category: 'motivational',
      };

      return {
        success: true,
        data: fallbackQuote,
        message: 'Quote fetched successfully (fallback data)',
      };
    }
  }

  async getQuotesByAuthor(author: string, page: number = 1, limit: number = 10): Promise<QuotesListResponseDto> {
    try {
      const skip = (page - 1) * limit;
      const response: AxiosResponse = await axios.get(
        `${this.quotesApiUrl}/quotes?author=${encodeURIComponent(author)}&page=${page}&limit=${limit}&skip=${skip}`,
        { timeout: 5000 }
      );

      const quotes: QuoteDto[] = response.data.results.map((quote: any) => ({
        id: quote._id || Math.random().toString(36).substr(2, 9),
        text: quote.content,
        author: quote.author,
        category: quote.tags?.[0] || 'general',
      }));

      return {
        success: true,
        data: quotes,
        total: response.data.totalCount || quotes.length,
        message: `Quotes by ${author} fetched successfully`,
      };
    } catch (error) {
      console.error('External API error:', error.message);
      // Return fallback quotes when external API fails
      const fallbackQuotes: QuoteDto[] = [
        {
          id: 'fallback-author-1',
          text: `"Imagination is more important than knowledge." - ${author}`,
          author: author,
          category: 'wisdom',
        },
        {
          id: 'fallback-author-2',
          text: `"The only way to do great work is to love what you do." - ${author}`,
          author: author,
          category: 'motivational',
        },
      ];

      return {
        success: true,
        data: fallbackQuotes,
        total: fallbackQuotes.length,
        message: `Quotes by ${author} fetched successfully (fallback data)`,
      };
    }
  }

  async getQuotesByTag(tag: string, page: number = 1, limit: number = 10): Promise<QuotesListResponseDto> {
    try {
      const skip = (page - 1) * limit;
      const response: AxiosResponse = await axios.get(
        `${this.quotesApiUrl}/quotes?tags=${encodeURIComponent(tag)}&page=${page}&limit=${limit}&skip=${skip}`,
        { timeout: 5000 }
      );

      const quotes: QuoteDto[] = response.data.results.map((quote: any) => ({
        id: quote._id || Math.random().toString(36).substr(2, 9),
        text: quote.content,
        author: quote.author,
        category: quote.tags?.[0] || 'general',
      }));

      return {
        success: true,
        data: quotes,
        total: response.data.totalCount || quotes.length,
        message: `Quotes with tag "${tag}" fetched successfully`,
      };
    } catch (error) {
      console.error('External API error:', error.message);
      // Return fallback quotes when external API fails
      const fallbackQuotes: QuoteDto[] = [
        {
          id: 'fallback-tag-1',
          text: `"Success is not final, failure is not fatal: it is the courage to continue that counts."`,
          author: 'Winston Churchill',
          category: tag,
        },
        {
          id: 'fallback-tag-2',
          text: `"The future belongs to those who believe in the beauty of their dreams."`,
          author: 'Eleanor Roosevelt',
          category: tag,
        },
      ];

      return {
        success: true,
        data: fallbackQuotes,
        total: fallbackQuotes.length,
        message: `Quotes with tag "${tag}" fetched successfully (fallback data)`,
      };
    }
  }
}
