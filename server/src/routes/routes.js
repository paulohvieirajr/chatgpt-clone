import express from 'express';
const router = express.Router();
import promptController from '../controllers/prompt-controller.js';

//router.post('/api/prompt', promptController.sendText);
router.post('/api/prompt', (req, res) => promptController.prototype.sendText(req, res));

export default router;