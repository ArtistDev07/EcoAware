import { Router } from 'express';

const router = Router();

router.post('/create', (req, res) => { res.send('Create Goal') });
router.put('/update', (req, res) => { res.send('Update Goal') });
router.get('/', (req, res) => { res.send('Get Goals') });

export default router;
