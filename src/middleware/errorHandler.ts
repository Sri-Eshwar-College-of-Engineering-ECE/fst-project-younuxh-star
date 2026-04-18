import { Request, Response, NextFunction } from 'express';

export const errorHandler = (err: any, req: Request, res: Response, next: NextFunction): void => {
  console.error(err);

  if (err.name === 'ValidationError') {
    res.status(400).json({ 
      message: 'Validation error',
      errors: Object.values(err.errors).map((e: any) => e.message)
    });
    return;
  }

  if (err.code === 11000) {
    res.status(400).json({ message: 'Duplicate entry' });
    return;
  }

  res.status(500).json({ message: 'Internal server error' });
};
