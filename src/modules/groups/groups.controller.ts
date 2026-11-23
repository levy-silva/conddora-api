import { Request, Response, NextFunction } from 'express';

import { NotFoundException } from '../../exceptions/notfound.exception';
import { createGroupDTO, groupIdDTO, updateGroupDTO } from './group.dtos';
import { GroupService } from './groups.service';

export class GroupController {
  constructor(private readonly groupService: GroupService) {}

  create = async (req: Request, res: Response, next: NextFunction) => {
    try {
      const dto = createGroupDTO.parse(req.body);

      const newGroup = await this.groupService.create({
        name: dto.name,
      });

      return res.status(201).json({
        status: 201,
        data: newGroup,
      });
    } catch (error) {
      next(error);
    }
  };

  findAll = async (req: Request, res: Response, next: NextFunction) => {
    try {
      const groups = await this.groupService.findAll();

      return res.status(200).json({
        status: 200,
        data: groups,
      });
    } catch (error) {
      next(error);
    }
  };

  findById = async (req: Request, res: Response, next: NextFunction) => {
    try {
      const { groupId } = groupIdDTO.parse(req.params);

      const group = await this.groupService.findById(groupId);

      if (!group) {
        throw new NotFoundException('Group not found');
      }

      return res.status(200).json({
        status: 200,
        data: group,
      });
    } catch (error) {
      next(error);
    }
  };

  update = async (req: Request, res: Response, next: NextFunction) => {
    try {
      const { groupId } = groupIdDTO.parse(req.params);
      const updateDTO = updateGroupDTO.parse(req.body);

      const group = await this.groupService.update(groupId, updateDTO);

      if (!group) {
        throw new NotFoundException('Group not found');
      }

      return res.status(200).json({
        status: 200,
        data: group,
      });
    } catch (error) {
      next(error);
    }
  };

  delete = async (req: Request, res: Response, next: NextFunction) => {
    try {
      const { groupId } = groupIdDTO.parse(req.params);

      const group = await this.groupService.delete(groupId);

      if (!group) {
        throw new NotFoundException('Group not found');
      }

      return res.status(200).json({
        status: 200,
        data: group,
      });
    } catch (error) {
      next(error);
    }
  };
}
