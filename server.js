const express = require('express');
const path = require('path');

const PORT = 3000;
const app = express();

// Servir todos os arquivos da pasta "public"
app.use(express.static(path.join(__dirname, 'public')));

// Servir a página principal
app.get('/', (req, res) => {
  res.sendFile(path.join(__dirname, 'StreamBox_TV.html'));
});

// Inicia o servidor
app.listen(PORT, () => {
  console.log(`Servidor rodando em http://localhost:${PORT}`);
});
