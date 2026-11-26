import { Request, Response, NextFunction } from 'express';

import { SupplierService } from './suppliers.service';

import {
  createSupplierDTO,
  supplierIdDTO,
  updateSupplierDTO,
} from './supplier.dtos';

export class SupplierController {
  constructor(private readonly supplierService: SupplierService) {}

  create = async (req: Request, res: Response, next: NextFunction) => {
    try {
      const dto = createSupplierDTO.parse(req.body);

      const newSupplier = await this.supplierService.create({
        tradeName: dto.tradeName,
        legalName: dto.legalName,
        email: dto.email,
        personType: dto.personType,
        taxId: dto.taxId,
      });

      return res.status(201).json({
        status: 201,
        data: newSupplier,
      });
    } catch (error) {
      next(error);
    }
  };

  findAll = async (req: Request, res: Response, next: NextFunction) => {
    try {
      const suppliers = await this.supplierService.findAll();

      return res.status(200).json({
        status: 200,
        data: suppliers,
      });
    } catch (error) {
      next(error);
    }
  };

  findById = async (req: Request, res: Response, next: NextFunction) => {
    try {
      const { supplierId } = supplierIdDTO.parse(req.params);

      const supplier = await this.supplierService.findById(supplierId);

      return res.status(200).json({
        status: 200,
        data: supplier,
      });
    } catch (error) {
      next(error);
    }
  };

  update = async (req: Request, res: Response, next: NextFunction) => {
    try {
      const { supplierId } = supplierIdDTO.parse(req.params);
      const updateDTO = updateSupplierDTO.parse(req.body);

      const supplier = await this.supplierService.update(supplierId, updateDTO);

      return res.status(200).json({
        status: 200,
        data: supplier,
      });
    } catch (error) {
      next(error);
    }
  };

  delete = async (req: Request, res: Response, next: NextFunction) => {
    try {
      const { supplierId } = supplierIdDTO.parse(req.params);

      const supplier = await this.supplierService.delete(supplierId);

      return res.status(200).json({
        status: 200,
        data: supplier,
      });
    } catch (error) {
      next(error);
    }
  };
}
