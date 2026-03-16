import { Injectable } from '@nestjs/common';
import axios from 'axios';

@Injectable()
export class AiService {
  async reviewCode(code: string) {
    const prompt = `
You are a senior software engineer.

Review the following code and provide:

1. Bugs
2. Security issues
3. Performance improvements
4. Best practices

Code:
${code}
`;

    const response = await axios.post('http://localhost:11434/api/generate', {
      model: 'phi3',
      prompt: prompt,
      stream: false,
    });

    // eslint-disable-next-line @typescript-eslint/no-unsafe-return, @typescript-eslint/no-unsafe-member-access
    return response.data.response;
  }
}
