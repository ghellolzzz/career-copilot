import { Router } from 'express';
import multer from 'multer';
import { requireAuth, requirePro } from '../middleware/auth.js';
import { resumeAnalysis, listResumeAnalyses, interviewQuestions } from '../controllers/aiController.js';

const upload = multer({ dest: 'uploads/', limits: { fileSize: 3 * 1024 * 1024 } });
const router = Router();

router.use(requireAuth);
router.post('/resume', requirePro, upload.single('resume'), resumeAnalysis);
router.get('/resume', listResumeAnalyses);
router.post('/interview', requirePro, interviewQuestions);

export default router;
