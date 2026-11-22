import { Request, Response, NextFunction } from 'express';

import { createUserDTO, updateUserDTO, userIdDTO } from './user.dtos';
import { NotFoundException } from '../../exceptions/notfound.exception';
import { UserService } from './users.service';

export class UserController {
  constructor(private readonly userService: UserService) {}

  create = async (req: Request, res: Response, next: NextFunction) => {
    try {
      const dto = createUserDTO.parse(req.body);

      const newUser = await this.userService.create({
        name: dto.name,
        email: dto.email,
        password: dto.password,
      });

      return res.status(201).json({
        status: 201,
        data: newUser,
      });
    } catch (error) {
      next(error);
    }
  };

  findAll = async (req: Request, res: Response, next: NextFunction) => {
    try {
      const users = await this.userService.findAll();

      return res.status(200).json({
        status: 200,
        data: users,
      });
    } catch (error) {
      next(error);
    }
  };

  findById = async (req: Request, res: Response, next: NextFunction) => {
    try {
      const { userId } = userIdDTO.parse(req.params);

      const user = await this.userService.findById(userId);

      if (!user) {
        throw new NotFoundException('User not found');
      }

      return res.status(200).json({
        status: 200,
        data: user,
      });
    } catch (error) {
      next(error);
    }
  };

  update = async (req: Request, res: Response, next: NextFunction) => {
    try {
      const { userId } = userIdDTO.parse(req.params);
      const updateDTO = updateUserDTO.parse(req.body);

      const user = await this.userService.update(userId, updateDTO);

      if (!user) {
        throw new NotFoundException('User not found');
      }

      return res.status(200).json({
        status: 200,
        data: user,
      });
    } catch (error) {
      next(error);
    }
  };

  delete = async (req: Request, res: Response, next: NextFunction) => {
    try {
      const { userId } = userIdDTO.parse(req.params);

      const user = await this.userService.delete(userId);

      if (!user) {
        throw new NotFoundException('User not found');
      }

      return res.status(200).json({
        status: 200,
        data: user,
      });
    } catch (error) {
      next(error);
    }
  };
}
