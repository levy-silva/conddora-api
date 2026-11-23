import { Router } from 'express';

import { GroupController } from '../modules/groups/groups.controller';
import { GroupService } from '../modules/groups/groups.service';

const groupSevice = new GroupService();
const groupController = new GroupController(groupSevice);

const groupsRouter = Router();

groupsRouter
  .route('/groups')
  .post(groupController.create)
  .get(groupController.findAll);

groupsRouter
  .route('/groups/:groupId')
  .get(groupController.findById)
  .patch(groupController.update)
  .delete(groupController.delete);

export default groupsRouter;
