import { Controller, Post, Body } from '@nestjs/common';
import { AiService } from './ai.service';

@Controller('ai')
export class AiController {
  constructor(private readonly aiService: AiService) {}

  @Post('review')
  async review(@Body('code') code: string) {
    // eslint-disable-next-line @typescript-eslint/no-unsafe-assignment
    const result = await this.aiService.reviewCode(code);

    return {
      // eslint-disable-next-line @typescript-eslint/no-unsafe-assignment
      review: result,
    };
  }
}
