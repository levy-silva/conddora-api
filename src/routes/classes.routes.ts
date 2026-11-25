import { Router } from 'express';

import { ClassController } from '../modules/classes/classes.controller';
import { ClassService } from '../modules/classes/classes.service';

const classService = new ClassService();
const classController = new ClassController(classService);

const classesRouter = Router();

classesRouter
  .route('/groups/:groupId/classes')
  .post(classController.create)
  .get(classController.finAllByGroup);

classesRouter.get('/classes', classController.findAll);

classesRouter
  .route('/classes/:classId')
  .get(classController.findById)
  .patch(classController.update)
  .delete(classController.delete);

export default classesRouter;
