import { Request, Response, NextFunction } from 'express';

import { NotFoundException } from '../exceptions/notfound.exception';

export const notFoundHandler = (
  _req: Request,
  _res: Response,
  next: NextFunction,
) => {
  return next(new NotFoundException('Resource not found'));
};
