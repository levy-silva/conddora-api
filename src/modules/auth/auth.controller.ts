import { Request, Response, NextFunction } from 'express';

import { AuthService } from './auth.service';
import { loginDTO } from './auth.dtos';

export class AuthController {
  constructor(private readonly authService: AuthService) {}

  signIn = async (req: Request, res: Response, next: NextFunction) => {
    try {
      const dto = loginDTO.parse(req.body);

      const accessToken = await this.authService.signIn({
        email: dto.email,
        password: dto.password,
      });

      return res.status(200).json({
        status: 200,
        accesstoken: accessToken,
      });
    } catch (error) {
      next(error);
    }
  };
}
