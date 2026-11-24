import { Request, Response, NextFunction } from 'express';

import { InternalServerErrorException } from '../exceptions/internal.server.error.exception';
import { ConflictException } from '../exceptions/conflict.exception';
import { BaseException } from '../exceptions/base.exception';
import { ZodError } from 'zod';

export const errorHandler = (
  error: unknown,
  _req: Request,
  res: Response,
  _next: NextFunction,
) => {
  // Handle custom application exceptions
  if (error instanceof BaseException) {
    return res.status(error.status).json({
      status: error.status,
      message: error.message,
    });
  }

  // Handle Zod validation errors
  if (error instanceof ZodError) {
    return res.status(400).json({
      status: 400,
      errors: error.issues.map((e) => ({
        message: e.message,
        field: e.path[0],
      })),
    });
  }

  // Handle PostgreSQL foreign key violations
  const pgError = error as { code?: string };

  if (pgError.code && pgError.code === '23503') {
    const err = new ConflictException(
      'Cannot delete this record because it is being used by another resource',
    );

    return res.status(err.status).json({
      status: err.status,
      message: err.message,
    });
  }

  // Handle unexpected errors
  if (error instanceof Error) {
    const err = new InternalServerErrorException(error.message);

    return res.status(err.status).json({
      status: err.status,
      message: err.message,
    });
  }
};
