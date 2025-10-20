import { Request, Response, NextFunction } from 'express';

export const validateCreateString = (req: Request, res: Response, next: NextFunction) => {
  const { value } = req.body;

  if (!value) {
    return res.status(400).json({ error: 'Missing "value" field' });
  }

  if (typeof value !== 'string') {
    return res.status(422).json({ error: 'Invalid data type for "value" (must be string)' });
  }

  next();
};