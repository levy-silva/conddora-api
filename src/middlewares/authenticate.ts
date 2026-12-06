import { Request, Response, NextFunction } from 'express';

import { UnauthorizedException } from '../exceptions/unauthorized.exception';
import jwt, { JwtPayload } from 'jsonwebtoken';

export const authenticate = (
  req: Request,
  _res: Response,
  next: NextFunction,
) => {
  try {
    const authHeader = req.headers.authorization;

    if (!authHeader) {
      throw new UnauthorizedException('Access token not provided');
    }

    const [schema, accesstoken] = authHeader.split(' ');

    if (schema !== 'Bearer' || !accesstoken) {
      throw new UnauthorizedException('Invalid authorization header');
    }

    const payload = jwt.verify(
      accesstoken,
      process.env.JWT_SECRET!,
    ) as JwtPayload;

    req.user = {
      id: payload.sub as string,
      email: payload.email,
    };

    return next();
  } catch (error) {
    next(error);
  }
};
