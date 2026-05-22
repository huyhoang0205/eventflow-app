import { Injectable, NestMiddleware, Logger } from '@nestjs/common';
import { Request, Response, NextFunction } from 'express';

@Injectable()
export class ServiceLoggerMiddleware implements NestMiddleware {
  private logger = new Logger('SUB-SERVICE');

  use(request: Request, response: Response, next: NextFunction): void {
    const correlationId = request.header('x-request-id') || 'INTERNAL-CALL';
    const startTime = Date.now();

    response.on('finish', () => {
      const { method, originalUrl } = request;
      const { statusCode } = response;
      const duration = Date.now() - startTime;

      this.logger.log(
        `[${correlationId}] [${method}] ${originalUrl} -> Handled with Status: ${statusCode} in ${duration}ms`,
      );
    });

    next();
  }
}
