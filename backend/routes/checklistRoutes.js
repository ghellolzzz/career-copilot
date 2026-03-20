import { Router } from 'express';
import { requireAuth } from '../middleware/auth.js';
import { getChecklist, updateChecklistItem } from '../controllers/checklistController.js';

const router = Router();

router.use(requireAuth);
router.get('/', getChecklist);
router.patch('/:itemId', updateChecklistItem);

export default router;
