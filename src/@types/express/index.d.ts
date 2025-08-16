import { Request } from 'express';

declare global {
  namespace Express {
    interface Request {
      requestId: string;
      user: {
        role: string;
        userId: string;
      };
    }
  }
}
