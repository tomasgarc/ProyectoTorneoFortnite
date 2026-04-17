const express = require('express');
const app = express();

app.set('view engine', 'ejs');
app.use(express.urlencoded({ extended: true }));
app.use(express.static('public'));

const teamRoutes = require('./routes/teamRoutes');
const playerRoutes = require('./routes/playerRoutes');

app.use('/teams', teamRoutes);
app.use('/teams/:id/players', playerRoutes);

app.get('/', (req, res) => res.redirect('/teams'));

app.listen(3000, () => {
  console.log('Servidor corriendo en http://localhost:3000');
});