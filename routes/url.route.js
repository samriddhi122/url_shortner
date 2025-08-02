import express from 'express';
import { createShortUrl ,handleAnalytics} from '../controllers/url.controller.js';
const router = express.Router();

router.post('/', createShortUrl);
router.get('/analytics/:shortId', handleAnalytics);

export default router;
export { router as urlRoute };  
