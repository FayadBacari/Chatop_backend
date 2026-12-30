import {
  ArgumentsHost,
  Catch,
  ExceptionFilter,
  HttpException,
} from '@nestjs/common';
import { Response } from 'express';

// Renvoie toutes les erreurs HTTP sous la forme { message: "..." }
@Catch(HttpException)
export class HttpExceptionFilter implements ExceptionFilter {
  catch(exception: HttpException, host: ArgumentsHost) {
    const response = host.switchToHttp().getResponse<Response>();
    const status = exception.getStatus();
    const error = exception.getResponse();

    let message = exception.message;

    // La validation des DTO renvoie une liste de messages : on prend le premier
    if (typeof error === 'object' && 'message' in error) {
      message = Array.isArray(error.message)
        ? String(error.message[0])
        : String(error.message);
    }

    response.status(status).json({ message });
  }
}
