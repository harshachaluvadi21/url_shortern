import express from 'express';
import {
  createShortUrl,
  getAllUrls,
  updateUrl,
  deleteUrl,
  getUrlStats
} from '../controllers/urlController.js';

const router = express.Router();

router.post('/', createShortUrl);
router.get('/', getAllUrls);
router.get('/:id/stats', getUrlStats);
router.put('/:id', updateUrl);
router.delete('/:id', deleteUrl);

export default router;
