import { Request, Response, NextFunction } from 'express';

import { PositionService } from './positions.service';

import {
  createPositionDTO,
  positionIdDTO,
  updatePositionDTO,
} from './position.dtos';

export class PositionController {
  constructor(private readonly positionService: PositionService) {}

  create = async (req: Request, res: Response, next: NextFunction) => {
    try {
      const dto = createPositionDTO.parse(req.body);

      const newPosition = await this.positionService.create({
        name: dto.name,
      });

      return res.status(201).json({
        status: 201,
        data: newPosition,
      });
    } catch (error) {
      next(error);
    }
  };

  findAll = async (req: Request, res: Response, next: NextFunction) => {
    try {
      const positions = await this.positionService.findAll();

      return res.status(200).json({
        status: 200,
        data: positions,
      });
    } catch (error) {
      next(error);
    }
  };

  findById = async (req: Request, res: Response, next: NextFunction) => {
    try {
      const { positionId } = positionIdDTO.parse(req.params);

      const position = await this.positionService.findById(positionId);

      return res.status(200).json({
        status: 200,
        data: position,
      });
    } catch (error) {
      next(error);
    }
  };

  update = async (req: Request, res: Response, next: NextFunction) => {
    try {
      const { positionId } = positionIdDTO.parse(req.params);
      const updateDTO = updatePositionDTO.parse(req.body);

      const position = await this.positionService.update(positionId, updateDTO);

      return res.status(200).json({
        status: 200,
        data: position,
      });
    } catch (error) {
      next(error);
    }
  };

  delete = async (req: Request, res: Response, next: NextFunction) => {
    try {
      const { positionId } = positionIdDTO.parse(req.params);

      const position = await this.positionService.delete(positionId);

      return res.status(200).json({
        status: 200,
        data: position,
      });
    } catch (error) {
      next(error);
    }
  };
}
