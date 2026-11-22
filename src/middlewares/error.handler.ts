import { Request, Response, NextFunction } from 'express';

import { InternalServerErrorException } from '../exceptions/internal.server.error.exception';
import { BaseException } from '../exceptions/base.exception';
import { ZodError } from 'zod';

export const errorHandler = (
  error: unknown,
  _req: Request,
  res: Response,
  _next: NextFunction,
) => {
  if (error instanceof BaseException) {
    return res.status(error.status).json({
      status: error.status,
      message: error.message,
    });
  } else if (error instanceof ZodError) {
    return res.status(400).json({
      status: 400,
      errors: error.issues.map((e) => ({
        message: e.message,
        field: e.path[0],
      })),
    });
  } else if (error instanceof Error) {
    const err = new InternalServerErrorException(error.message);
    return res.status(err.status).json({
      status: err.status,
      message: err.message,
    });
  }
};
