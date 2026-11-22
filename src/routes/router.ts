import express, { Application } from 'express';

export const router = (app: Application) => {
  app.route('/').get((req, res) =>
    res.status(200).json({
      message: 'Server running',
    }),
  );

  app.use(express.json());
};
