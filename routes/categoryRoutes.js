import { Router } from 'express'
import Category from '../models/Category.js'

const categoryRouter = Router()

categoryRouter.post('/', async (req, res) => {
  try {
    const category = new Category(req.body)
    await category.save()
    res.status(201).json(category)
  } catch (error) {
    res.status(400).json({ error: error.message })
  }
})

export default categoryRouter
