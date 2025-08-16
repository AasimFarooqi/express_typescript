import { NextFunction, Request, Response } from 'express';

interface CacheOptions {
  duration?: number;
  private?: boolean;
}

export const cache = (
  options: CacheOptions = { duration: 300, private: true },
) => {
  const duration = options.duration ?? 300;

  return (req: Request, res: Response, next: NextFunction) => {
    if (process.env.NODE_ENV === 'production' && req.method === 'GET') {
      res.set(
        'Cache-Control',
        // eslint-disable-next-line @typescript-eslint/restrict-template-expressions
        `${options.private ? 'private' : 'public'}, max-age=${duration}`,
      );
    } else {
      res.set('Cache-Control', 'no-store');
    }
    next();
  };
};
