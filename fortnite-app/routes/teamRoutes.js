const express = require('express');
const router = express.Router();
const { listTeams, showCreateForm, createTeam, showEditFormTeam, updateTeam, deleteTeam } = require('../controllers/teamController');

router.get('/', listTeams);
router.get('/create', showCreateForm);
router.post('/', createTeam);
router.get('/:id/edit', showEditFormTeam);
router.post('/:id/edit', updateTeam);
router.post('/:id/delete', deleteTeam);

module.exports = router;