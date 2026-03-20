import { Router } from 'express';
import { requireAuth } from '../middleware/auth.js';
import { checkout, webhook } from '../controllers/billingController.js';

const router = Router();

router.post('/checkout', requireAuth, checkout);
router.post('/webhook', webhook); // do not auth; Stripe signs it in production

export default router;
