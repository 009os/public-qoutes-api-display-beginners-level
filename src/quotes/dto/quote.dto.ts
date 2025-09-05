import { ApiProperty } from '@nestjs/swagger';

export class QuoteDto {
  @ApiProperty({
    description: 'The unique identifier of the quote',
    example: '1',
  })
  id: string;

  @ApiProperty({
    description: 'The quote text',
    example: 'The only way to do great work is to love what you do.',
  })
  text: string;

  @ApiProperty({
    description: 'The author of the quote',
    example: 'Steve Jobs',
  })
  author: string;

  @ApiProperty({
    description: 'The category or tag of the quote',
    example: 'motivational',
    required: false,
  })
  category?: string;
}

export class QuoteResponseDto {
  @ApiProperty({
    description: 'Success status',
    example: true,
  })
  success: boolean;

  @ApiProperty({
    description: 'The quote data',
    type: QuoteDto,
  })
  data: QuoteDto;

  @ApiProperty({
    description: 'Response message',
    example: 'Quote fetched successfully',
  })
  message: string;
}

export class QuotesListResponseDto {
  @ApiProperty({
    description: 'Success status',
    example: true,
  })
  success: boolean;

  @ApiProperty({
    description: 'Array of quotes',
    type: [QuoteDto],
  })
  data: QuoteDto[];

  @ApiProperty({
    description: 'Total number of quotes',
    example: 10,
  })
  total: number;

  @ApiProperty({
    description: 'Response message',
    example: 'Quotes fetched successfully',
  })
  message: string;
}
