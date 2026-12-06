import { Router } from 'express';

import { AuthController } from '../modules/auth/auth.controller';
import { UserService } from '../modules/users/users.service';
import { AuthService } from '../modules/auth/auth.service';

const userService = new UserService();
const authService = new AuthService(userService);
const authController = new AuthController(authService);

const authRouter = Router();

authRouter.post('/auth/sign-in', authController.signIn);

export default authRouter;
