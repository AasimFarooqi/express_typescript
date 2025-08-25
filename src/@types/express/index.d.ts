import { Request } from 'express';
import { ParamsDictionary } from 'express-serve-static-core';

declare global {
  namespace Express {
    interface Request {
      requestId: string;
      user: {
        companyId: number;
        roleId: number;
        terminalId: null | number;
        userId: number;
      };
    }
  }
}

export type TypedRequestBody<T> = Request<ParamsDictionary, unknown, T>;
