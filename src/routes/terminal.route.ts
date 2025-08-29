import { TerminalController } from '#controllers/terminal/terminal.controller.js';
import { requireAuth } from '#middleware/authMiddleware.js';
import { validateRequest } from '#middleware/validateRequest.js';
import { TerminalService } from '#services/terminal/terminal.service.js';
import {
  createTerminalSchema,
  updateTerminalSchema,
} from '#validators/terminal.validator.js';
import { Router } from 'express';

const router = Router();

const terminalService = new TerminalService();
const terminalController = new TerminalController(terminalService);

router.post(
  '/create-terminal',
  requireAuth,
  validateRequest(createTerminalSchema),
  terminalController.createTerminal,
);
router.get('/list-terminal', requireAuth, terminalController.listTerminals);
router.delete(
  '/delete-terminal/:terminalId',
  requireAuth,
  terminalController.deleteTerminal,
);
router.put(
  '/update-terminal',
  requireAuth,
  validateRequest(updateTerminalSchema),
  terminalController.updateTerminal,
);
router.get(
  '/get-terminal/:terminalId',
  requireAuth,
  terminalController.getTerminalById,
);

export default router;
