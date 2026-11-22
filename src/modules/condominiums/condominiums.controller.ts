import { Request, Response, NextFunction } from 'express';

import { NotFoundException } from '../../exceptions/notfound.exception';
import { CondominiumService } from './condominiums.service';

import {
  condominiumIdDTO,
  createCondominiumDTO,
  updateCondominiumDTO,
} from './condominium.dtos';

export class CondominiumController {
  constructor(private readonly condominiumService: CondominiumService) {}

  create = async (req: Request, res: Response, next: NextFunction) => {
    try {
      const dto = createCondominiumDTO.parse(req.body);

      const newCondominium = await this.condominiumService.create({
        tradeName: dto.tradeName,
        legalName: dto.legalName,
        cnpj: dto.cnpj,
        street: dto.street,
        neighborhood: dto.neighborhood,
        number: dto.number,
        complement: dto.complement,
        city: dto.city,
        state: dto.state,
        postalCode: dto.postalCode,
      });

      return res.status(201).json({
        status: 201,
        data: newCondominium,
      });
    } catch (error) {
      next(error);
    }
  };

  findAll = async (req: Request, res: Response, next: NextFunction) => {
    try {
      const condominiums = await this.condominiumService.findAll();

      return res.status(200).json({
        status: 200,
        data: condominiums,
      });
    } catch (error) {
      next(error);
    }
  };

  findById = async (req: Request, res: Response, next: NextFunction) => {
    try {
      const { condominiumId } = condominiumIdDTO.parse(req.params);

      const condominium = await this.condominiumService.findById(condominiumId);

      if (!condominium) {
        throw new NotFoundException('Condominium not found');
      }

      return res.status(200).json({
        status: 200,
        data: condominium,
      });
    } catch (error) {
      next(error);
    }
  };

  update = async (req: Request, res: Response, next: NextFunction) => {
    try {
      const { condominiumId } = condominiumIdDTO.parse(req.params);
      const updateDTO = updateCondominiumDTO.parse(req.body);

      const condominium = await this.condominiumService.update(
        condominiumId,
        updateDTO,
      );

      if (!condominium) {
        throw new NotFoundException('Condominium not found');
      }

      return res.status(200).json({
        status: 200,
        data: condominium,
      });
    } catch (error) {
      next(error);
    }
  };

  delete = async (req: Request, res: Response, next: NextFunction) => {
    try {
      const { condominiumId } = condominiumIdDTO.parse(req.params);

      const condominium = await this.condominiumService.delete(condominiumId);

      if (!condominium) {
        throw new NotFoundException('Condominium not found');
      }

      return res.status(200).json({
        status: 200,
        data: condominium,
      });
    } catch (error) {
      next(error);
    }
  };
}
