import express, { Application } from 'express';

import { authenticate } from '../middlewares/authenticate';

import condominiumsRouter from './condominiums.routes';
import positionsRouter from './positions.routes';
import suppliersRouter from './suppliers.routes';
import classesRouter from './classes.routes';
import groupsRouter from './groups.routes';
import usersRouter from './users.routes';
import authRouter from './auth.routes';

export const router = (app: Application) => {
  app.route('/').get((_req, res) =>
    res.status(200).json({
      message: 'Server running',
    }),
  );

  app.use(express.json());

  app.use(
    '/api',
    authRouter,
    authenticate,
    usersRouter,
    condominiumsRouter,
    groupsRouter,
    classesRouter,
    suppliersRouter,
    positionsRouter,
  );
};
