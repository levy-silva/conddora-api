import { Router } from 'express';

import { PositionController } from '../modules/positions/positions.controller';
import { PositionService } from '../modules/positions/positions.service';

const positionService = new PositionService();
const positionController = new PositionController(positionService);

const positionsRouter = Router();

positionsRouter
  .route('/positions')
  .post(positionController.create)
  .get(positionController.findAll);

positionsRouter
  .route('/positions/:positionId')
  .get(positionController.findById)
  .patch(positionController.update)
  .delete(positionController.delete);

export default positionsRouter;
