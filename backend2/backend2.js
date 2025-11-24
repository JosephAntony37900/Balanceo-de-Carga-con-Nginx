const express = require('express');
const app = express();
const port = process.env.PORT || 8081;

app.get('/', (req, res) => {
  res.send(`Backend 2 funcionando en puerto ${port}`);
});

app.listen(port, () =>
  console.log(`Backend 2 activo en puerto ${port}`)
);
