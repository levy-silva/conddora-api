import { Router } from 'express';

import { CondominiumController } from '../modules/condominiums/condominiums.controller';
import { CondominiumService } from '../modules/condominiums/condominiums.service';

const condominiumService = new CondominiumService();
const condominiumController = new CondominiumController(condominiumService);

const condominiumsRouter = Router();

condominiumsRouter
  .route('/condominiums')
  .post(condominiumController.create)
  .get(condominiumController.findAll);

condominiumsRouter
  .route('/condominiums/:condominiumId')
  .get(condominiumController.findById)
  .patch(condominiumController.update)
  .delete(condominiumController.delete);

export default condominiumsRouter;
