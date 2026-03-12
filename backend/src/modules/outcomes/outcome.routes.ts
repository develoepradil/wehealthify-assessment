import { Router } from 'express';
import { authMiddleware, validate } from '../../middleware';
import { listOutcomesController, createOutcomeController } from './outcome.controller';
import { createOutcomeValidators } from './outcome.validators';

const router = Router();
router.use(authMiddleware);
router.get('/', listOutcomesController);
router.post('/', validate(createOutcomeValidators), createOutcomeController);
export default router;
