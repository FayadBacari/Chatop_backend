import {
  ArgumentsHost,
  Catch,
  ExceptionFilter,
  HttpException,
} from '@nestjs/common';
import { Response } from 'express';

// Toutes les erreurs sont retournées comme ça : { message: "..." }
@Catch(HttpException)
export class HttpExceptionFilter implements ExceptionFilter {
  catch(exception: HttpException, host: ArgumentsHost) {
    const response = host.switchToHttp().getResponse<Response>();
    const status = exception.getStatus();
    const error = exception.getResponse();

    let message = exception.message;

    // La validation donne une liste d'erreurs, on prend juste la première
    if (typeof error === 'object' && 'message' in error) {
      message = Array.isArray(error.message)
        ? String(error.message[0])
        : String(error.message);
    }

    response.status(status).json({ message });
  }
}
