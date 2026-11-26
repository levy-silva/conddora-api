import { Router } from 'express';

import { SupplierController } from '../modules/suppliers/suppliers.controller';
import { SupplierService } from '../modules/suppliers/suppliers.service';

const supplierService = new SupplierService();
const supplierController = new SupplierController(supplierService);

const suppliersRouter = Router();

suppliersRouter
  .route('/suppliers')
  .post(supplierController.create)
  .get(supplierController.findAll);

suppliersRouter
  .route('/suppliers/:supplierId')
  .get(supplierController.findById)
  .patch(supplierController.update)
  .delete(supplierController.delete);

export default suppliersRouter;
