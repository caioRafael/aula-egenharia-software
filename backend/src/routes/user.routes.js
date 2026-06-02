// Importa express
const express = require('express')
const router = express.Router()

// Importa Prisma Client
const { PrismaClient } = require('@prisma/client')
const prisma = new PrismaClient()

// GET /users → listar usuários
router.get('/', async (req, res) => {
  const users = await prisma.user.findMany()
  res.json(users)
})

// POST /users → criar usuário
router.post('/', async (req, res) => {
  const { name, email } = req.body

  try {
    const user = await prisma.user.create({
      data: { name, email }
    })

    res.json(user)
  } catch (error) {
    res.status(400).json({ error: 'Erro ao criar usuário (email pode já existir)' })
  }
})

// PUT /users/:id → atualizar usuário
router.put('/:id', async (req, res) => {
  const { id } = req.params
  const { name, email } = req.body

  try {
    const user = await prisma.user.update({
      where: { id: Number(id) },
      data: { name, email }
    })

    res.json(user)
  } catch (error) {
    res.status(400).json({ error: 'Erro ao atualizar usuário' })
  }
})

// DELETE /users/:id → deletar usuário
router.delete('/:id', async (req, res) => {
  const { id } = req.params

  try {
    await prisma.user.delete({
      where: { id: Number(id) }
    })

    res.json({ message: 'Usuário deletado' })
  } catch (error) {
    res.status(400).json({ error: 'Erro ao deletar usuário' })
  }
})

module.exports = router
