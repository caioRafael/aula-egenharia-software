// Importações principais
const express = require('express')
const cors = require('cors')

// Importa rotas
const userRoutes = require('./routes/user.routes')

// Cria aplicação Express
const app = express()

// Habilita CORS (permite acesso do frontend)
app.use(cors())

// Permite trabalhar com JSON
app.use(express.json())

// Registra rotas de usuários
app.use('/users', userRoutes)

// Porta do servidor
const PORT = 3001

// Inicia servidor
app.listen(PORT, () => {
  console.log(`Servidor rodando em http://localhost:${PORT}`)
})
