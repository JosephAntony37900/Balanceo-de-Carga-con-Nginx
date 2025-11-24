const express = require('express');
const app = express();
const port = process.env.PORT || 8080;

app.get('/', (req, res) => {
  res.send(`Backend 1 funcionando en puerto ${port}`);
});

app.listen(port, () =>
  console.log(`Backend 1 activo en puerto ${port}`)
);
