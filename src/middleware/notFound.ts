import { errorResponse } from '#utils/apiResponse.js';
import { Request, Response } from 'express';

export const notFoundHandler = (req: Request, res: Response) => {
  errorResponse(res, '🔍 Ooops! Looks like you are lost. 🗺️', 404);
};
