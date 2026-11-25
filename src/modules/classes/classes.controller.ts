import { Request, Response, NextFunction } from 'express';

import { classIdDTO, createClassDTO, updateClassDTO } from './class.dtos';
import { groupIdDTO } from '../groups/group.dtos';
import { ClassService } from './classes.service';

export class ClassController {
  constructor(private readonly classService: ClassService) {}

  create = async (req: Request, res: Response, next: NextFunction) => {
    try {
      const { groupId } = groupIdDTO.parse(req.params);
      const dto = createClassDTO.parse(req.body);

      const newClass = await this.classService.create(groupId, {
        code: dto.code,
        name: dto.name,
      });

      return res.status(201).json({
        status: 201,
        data: newClass,
      });
    } catch (error) {
      next(error);
    }
  };

  findAll = async (req: Request, res: Response, next: NextFunction) => {
    try {
      const classes = await this.classService.findAll();

      return res.status(200).json({
        status: 200,
        data: classes,
      });
    } catch (error) {
      next(error);
    }
  };

  finAllByGroup = async (req: Request, res: Response, next: NextFunction) => {
    try {
      const { groupId } = groupIdDTO.parse(req.params);

      const classes = await this.classService.findAllByGroup(groupId);

      return res.status(200).json({
        status: 200,
        data: classes,
      });
    } catch (error) {
      next(error);
    }
  };

  findById = async (req: Request, res: Response, next: NextFunction) => {
    try {
      const { classId } = classIdDTO.parse(req.params);

      const finantialClass = await this.classService.findById(classId);

      return res.status(200).json({
        status: 200,
        data: finantialClass,
      });
    } catch (error) {
      next(error);
    }
  };

  update = async (req: Request, res: Response, next: NextFunction) => {
    try {
      const { classId } = classIdDTO.parse(req.params);
      const updateDTO = updateClassDTO.parse(req.body);

      const updatedClass = await this.classService.update(classId, updateDTO);

      return res.status(200).json({
        status: 200,
        data: updatedClass,
      });
    } catch (error) {
      next(error);
    }
  };

  delete = async (req: Request, res: Response, next: NextFunction) => {
    try {
      const { classId } = classIdDTO.parse(req.params);

      const deletedClass = await this.classService.delete(classId);

      return res.status(200).json({
        status: 200,
        data: deletedClass,
      });
    } catch (error) {
      next(error);
    }
  };
}
