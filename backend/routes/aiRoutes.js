import { Router } from 'express';
import multer from 'multer';
import { requireAuth, requirePro } from '../middleware/auth.js';
import { resumeAnalysis, listResumeAnalyses, interviewQuestions } from '../controllers/aiController.js';

const upload = multer({
  dest: 'uploads/',
  limits: { fileSize: 10 * 1024 * 1024 },
  fileFilter: (_req, file, cb) => {
    const isPdf = file.mimetype?.includes('pdf') || file.originalname?.toLowerCase().endsWith('.pdf');
    if (!isPdf) {
      return cb(new Error('Only PDF files are allowed.'));
    }
    return cb(null, true);
  }
});
const router = Router();

router.use(requireAuth);
router.post('/resume', requirePro, upload.single('resume'), resumeAnalysis);
router.get('/resume', listResumeAnalyses);
router.post('/interview', requirePro, interviewQuestions);

export default router;
