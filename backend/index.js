const express = require('express');
const cors = require('cors');
const db = require('./db');
const app = express();
const PORT = 3001;

app.use(cors());
app.use(express.json());

db.sync();

app.get('/', (req, res) => {
  res.send({ message: 'Hello World!' });
});

app.use('/tasks', require('./routes/tasks.routes'));

app.listen(PORT, () => {
  console.log(` http://localhost:${PORT}`);
});
