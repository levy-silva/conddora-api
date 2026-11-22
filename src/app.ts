import express from 'express';

import { notFoundHandler } from './middlewares/notfound.handler';
import { errorHandler } from './middlewares/error.handler';
import { router } from './routes/router';

const app = express();
router(app);

app.use(notFoundHandler);

app.use(errorHandler);

export default app;
