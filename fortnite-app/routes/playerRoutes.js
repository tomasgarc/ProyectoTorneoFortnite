const express = require('express');
const router = express.Router({ mergeParams: true });
const { listPlayers, showCreateForm, createPlayer, showEditFormPlayer, updatePlayer, deletePlayer } = require('../controllers/playerController');

router.get('/', listPlayers);
router.get('/create', showCreateForm);
router.post('/', createPlayer);
router.get('/:playerId/edit', showEditFormPlayer);
router.post('/:playerId/edit', updatePlayer);
router.post('/:playerId/delete', deletePlayer);

module.exports = router;