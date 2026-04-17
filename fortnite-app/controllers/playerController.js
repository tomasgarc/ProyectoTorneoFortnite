const db = require('../config/db');

const listPlayers = async (req, res) => {
  const { id } = req.params;
  try {
    const [players] = await db.query(
      'SELECT * FROM players WHERE equipo_id = ?', [id]
    );
    const [[team]] = await db.query('SELECT * FROM teams WHERE id = ?', [id]);
    res.render('players/list', { players, team });
  } catch (err) {
    res.status(500).send('Error al obtener jugadores: ' + err.message);
  }
};

const showCreateForm = async (req, res) => {
  const { id } = req.params;
  try {
    const [teams] = await db.query('SELECT * FROM teams');
    res.render('players/create', { teams, equipo_id: id });
  } catch (err) {
    res.status(500).send('Error al cargar formulario: ' + err.message);
  }
};

const createPlayer = async (req, res) => {
  const { nickname, puntos, equipo_id } = req.body;
  try {
    await db.query(
      'INSERT INTO players (nickname, puntos, equipo_id) VALUES (?, ?, ?)',
      [nickname, puntos, equipo_id]
    );
    res.redirect(`/teams/${equipo_id}/players`);
  } catch (err) {
    res.status(500).send('Error al fichar jugador: ' + err.message);
  }
};

const showEditFormPlayer = async (req, res) => {
  const { id, playerId } = req.params;
  try {
    const [[player]] = await db.query('SELECT * FROM players WHERE id = ?', [playerId]);
    const [teams] = await db.query('SELECT * FROM teams');
    res.render('players/edit', { player, teams, equipo_id: id });
  } catch (err) {
    res.status(500).send('Error al cargar formulario: ' + err.message);
  }
};

const updatePlayer = async (req, res) => {
  const { id, playerId } = req.params;
  const { nickname, puntos, equipo_id_nuevo } = req.body;
  try {
    await db.query('UPDATE players SET nickname = ?, puntos = ?, equipo_id = ? WHERE id = ?', [nickname, puntos, equipo_id_nuevo, playerId]);
    // Redirect to the old team or new team view depending on structure. We will redirect to the current team's player view.
    res.redirect(`/teams/${id}/players`);
  } catch (err) {
    res.status(500).send('Error al actualizar jugador: ' + err.message);
  }
};

const deletePlayer = async (req, res) => {
  const { id, playerId } = req.params;
  try {
    await db.query('DELETE FROM players WHERE id = ?', [playerId]);
    res.redirect(`/teams/${id}/players`);
  } catch (err) {
    res.status(500).send('Error al eliminar jugador: ' + err.message);
  }
};

module.exports = { listPlayers, showCreateForm, createPlayer, showEditFormPlayer, updatePlayer, deletePlayer };