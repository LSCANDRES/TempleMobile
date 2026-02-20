import { Request, Response, NextFunction } from 'express';

/**
 * Wrapper para manejar errores en controladores async.
 * Evita tener que escribir try/catch en cada controlador.
 */
export const asyncHandler = (
  fn: (req: Request, res: Response, next: NextFunction) => Promise<void>
) => {
  return (req: Request, res: Response, next: NextFunction): void => {
    Promise.resolve(fn(req, res, next)).catch(next);
  };
};
