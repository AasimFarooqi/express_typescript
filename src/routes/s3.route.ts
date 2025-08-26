import { S3Controller } from '#controllers/s3.controller.js';
import { requireAuth } from '#middleware/authMiddleware.js';
import { fileHandler } from '#middleware/fileHandler.js';
import { S3Service } from '#services/s3.service.js';
import { Router } from 'express';
import multer from 'multer';

const upload = multer();
const router = Router();

const s3Service = new S3Service();
const s3Controller = new S3Controller(s3Service);

router.post(
  '/upload',
  requireAuth,
  upload.array('files', 5),
  fileHandler,
  s3Controller.upload,
);
router.get('/check/:key', requireAuth, s3Controller.check);
router.delete('/delete/:key', requireAuth, s3Controller.delete);

export default router;
