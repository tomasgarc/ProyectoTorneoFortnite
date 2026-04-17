const db = require('../config/db');

const listTeams = async (req, res) => {
  try {
    const [teams] = await db.query('SELECT * FROM teams');
    res.render('teams/index', { teams });
  } catch (err) {
    res.status(500).send('Error al obtener equipos: ' + err.message);
  }
};

const showCreateForm = (req, res) => {
  res.render('teams/create');
};

const createTeam = async (req, res) => {
  const { nombre, logo_url } = req.body;
  try {
    await db.query('INSERT INTO teams (nombre, logo_url) VALUES (?, ?)', [nombre, logo_url]);
    res.redirect('/teams');
  } catch (err) {
    res.status(500).send('Error al crear equipo: ' + err.message);
  }
};

const showEditFormTeam = async (req, res) => {
  const { id } = req.params;
  try {
    const [[team]] = await db.query('SELECT * FROM teams WHERE id = ?', [id]);
    res.render('teams/edit', { team });
  } catch (err) {
    res.status(500).send('Error al cargar formulario: ' + err.message);
  }
};

const updateTeam = async (req, res) => {
  const { id } = req.params;
  const { nombre, logo_url } = req.body;
  try {
    await db.query('UPDATE teams SET nombre = ?, logo_url = ? WHERE id = ?', [nombre, logo_url, id]);
    res.redirect('/teams');
  } catch (err) {
    res.status(500).send('Error al actualizar equipo: ' + err.message);
  }
};

const deleteTeam = async (req, res) => {
  const { id } = req.params;
  try {
    await db.query('DELETE FROM teams WHERE id = ?', [id]);
    res.redirect('/teams');
  } catch (err) {
    res.status(500).send('Error al eliminar equipo: ' + err.message);
  }
};

module.exports = { listTeams, showCreateForm, createTeam, showEditFormTeam, updateTeam, deleteTeam };