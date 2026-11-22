import { Router } from 'express';
import { UserController } from '../modules/users/users.controller';
import { UserService } from '../modules/users/users.service';

const userService = new UserService();
const userController = new UserController(userService);

const usersRouter = Router();

usersRouter
  .route('/users')
  .post(userController.create)
  .get(userController.findAll);

usersRouter
  .route('/users/:userId')
  .get(userController.findById)
  .patch(userController.update)
  .delete(userController.delete);

export default usersRouter;
