import { Router } from 'express';
import { StringController } from '../controllers/stringController';
import { validateCreateString } from '../middleware/validators';

const router = Router();

router.post('/strings', validateCreateString, StringController.createString);
router.get('/strings/filter-by-natural-language', StringController.filterByNaturalLanguage);
router.get('/strings/:string_value', StringController.getString);
router.get('/strings', StringController.getAllStrings);
router.delete('/strings/:string_value', StringController.deleteString);

export default router;