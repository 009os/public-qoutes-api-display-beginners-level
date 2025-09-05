import {
  Controller,
  Get,
  Param,
  Query,
  ParseIntPipe,
  DefaultValuePipe,
  HttpStatus,
} from '@nestjs/common';
import {
  ApiTags,
  ApiOperation,
  ApiResponse,
  ApiParam,
  ApiQuery,
} from '@nestjs/swagger';
import { QuotesService } from './quotes.service';
import { QuoteResponseDto, QuotesListResponseDto } from './dto/quote.dto';

@ApiTags('quotes')
@Controller('quotes')
export class QuotesController {
  constructor(private readonly quotesService: QuotesService) {}

  @Get('random')
  @ApiOperation({ 
    summary: 'Get a random quote',
    description: 'Fetches a random quote from the public quotes API'
  })
  @ApiResponse({
    status: 200,
    description: 'Random quote fetched successfully',
    type: QuoteResponseDto,
  })
  @ApiResponse({
    status: 500,
    description: 'Internal server error',
  })
  async getRandomQuote(): Promise<QuoteResponseDto> {
    return this.quotesService.getRandomQuote();
  }

  @Get()
  @ApiOperation({ 
    summary: 'Get quotes with pagination',
    description: 'Fetches a list of quotes with pagination support'
  })
  @ApiQuery({
    name: 'page',
    required: false,
    type: Number,
    description: 'Page number (default: 1)',
    example: 1,
  })
  @ApiQuery({
    name: 'limit',
    required: false,
    type: Number,
    description: 'Number of quotes per page (default: 10)',
    example: 10,
  })
  @ApiResponse({
    status: 200,
    description: 'Quotes fetched successfully',
    type: QuotesListResponseDto,
  })
  @ApiResponse({
    status: 500,
    description: 'Internal server error',
  })
  async getQuotes(
    @Query('page', new DefaultValuePipe(1), ParseIntPipe) page: number,
    @Query('limit', new DefaultValuePipe(10), ParseIntPipe) limit: number,
  ): Promise<QuotesListResponseDto> {
    return this.quotesService.getQuotes(page, limit);
  }

  @Get('author/:author')
  @ApiOperation({ 
    summary: 'Get quotes by author',
    description: 'Fetches quotes from a specific author with pagination'
  })
  @ApiParam({
    name: 'author',
    description: 'Author name to search for',
    example: 'Albert Einstein',
  })
  @ApiQuery({
    name: 'page',
    required: false,
    type: Number,
    description: 'Page number (default: 1)',
    example: 1,
  })
  @ApiQuery({
    name: 'limit',
    required: false,
    type: Number,
    description: 'Number of quotes per page (default: 10)',
    example: 10,
  })
  @ApiResponse({
    status: 200,
    description: 'Quotes by author fetched successfully',
    type: QuotesListResponseDto,
  })
  @ApiResponse({
    status: 500,
    description: 'Internal server error',
  })
  async getQuotesByAuthor(
    @Param('author') author: string,
    @Query('page', new DefaultValuePipe(1), ParseIntPipe) page: number,
    @Query('limit', new DefaultValuePipe(10), ParseIntPipe) limit: number,
  ): Promise<QuotesListResponseDto> {
    return this.quotesService.getQuotesByAuthor(author, page, limit);
  }

  @Get('tag/:tag')
  @ApiOperation({ 
    summary: 'Get quotes by tag',
    description: 'Fetches quotes with a specific tag with pagination'
  })
  @ApiParam({
    name: 'tag',
    description: 'Tag to search for',
    example: 'motivational',
  })
  @ApiQuery({
    name: 'page',
    required: false,
    type: Number,
    description: 'Page number (default: 1)',
    example: 1,
  })
  @ApiQuery({
    name: 'limit',
    required: false,
    type: Number,
    description: 'Number of quotes per page (default: 10)',
    example: 10,
  })
  @ApiResponse({
    status: 200,
    description: 'Quotes by tag fetched successfully',
    type: QuotesListResponseDto,
  })
  @ApiResponse({
    status: 500,
    description: 'Internal server error',
  })
  async getQuotesByTag(
    @Param('tag') tag: string,
    @Query('page', new DefaultValuePipe(1), ParseIntPipe) page: number,
    @Query('limit', new DefaultValuePipe(10), ParseIntPipe) limit: number,
  ): Promise<QuotesListResponseDto> {
    return this.quotesService.getQuotesByTag(tag, page, limit);
  }

  @Get(':id')
  @ApiOperation({ 
    summary: 'Get quote by ID',
    description: 'Fetches a specific quote by its ID'
  })
  @ApiParam({
    name: 'id',
    description: 'Quote ID',
    example: '5d6ede6a0ba62570afcedd3a',
  })
  @ApiResponse({
    status: 200,
    description: 'Quote fetched successfully',
    type: QuoteResponseDto,
  })
  @ApiResponse({
    status: 404,
    description: 'Quote not found',
  })
  @ApiResponse({
    status: 500,
    description: 'Internal server error',
  })
  async getQuoteById(@Param('id') id: string): Promise<QuoteResponseDto> {
    return this.quotesService.getQuoteById(id);
  }
}
