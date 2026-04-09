import { Router } from 'express';
import { createTeam, getTeams, addMember, removeMember, updateTeam, deleteTeam } from '../controllers/team.js';
import { authenticate, authorize } from '../middleware/auth.js';

const router = Router();

router.use(authenticate);

router.get('/', getTeams);
// USER, MANAGER, and ADMIN can create teams
router.post('/', authorize(['ADMIN', 'MANAGER', 'USER']), createTeam);

// Only ADMIN and MANAGER can update or delete teams
router.patch('/:teamId', authorize(['ADMIN', 'MANAGER']), updateTeam);
router.delete('/:teamId', authorize(['ADMIN', 'MANAGER']), deleteTeam);

router.post('/:teamId/members', authorize(['ADMIN', 'MANAGER']), addMember);
router.delete('/:teamId/members/:userId', authorize(['ADMIN', 'MANAGER']), removeMember);

export default router;
