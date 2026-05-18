import express from 'express';
import {
  getFields,
  getField,
  createField,
  updateField,
  deleteField,
  getFieldAvailability
} from '../controllers/field.controller.js';
import { protect, authorize } from '../middleware/auth.js';

const router = express.Router();

router.route('/')
  .get(getFields)
  .post(protect, authorize('field_owner', 'admin'), createField);

router.route('/:id')
  .get(getField)
  .put(protect, authorize('field_owner', 'admin'), updateField)
  .delete(protect, authorize('field_owner', 'admin'), deleteField);

router.get('/:id/availability', getFieldAvailability);

export default router;
