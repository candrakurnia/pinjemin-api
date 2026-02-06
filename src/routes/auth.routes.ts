import { Router } from 'express';
import { register, login } from '../controllers/auth.controller';
import { validate } from '../middlewares/validate.middleware';
import { RegisterDTO, LoginDTO } from '../dtos/auth.dto';

const router = Router();

router.post('/register', validate(RegisterDTO), register);
router.post('/login', validate(LoginDTO), login);

export default router;
