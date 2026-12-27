import { Router } from 'express';
import * as books from '../controllers/books.controller.js';
import validateId from '../middleware/validateId.js';
import validateBook from '../middleware/validateBook.js';

const router = Router();

router.get('/', books.list);
router.get('/:id', validateId, books.getOne);
router.post('/', validateBook, books.create);
router.put('/:id', validateId, validateBook, books.update);
router.delete('/:id', validateId, books.remove);

export default router;
