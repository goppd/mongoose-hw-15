import express from 'express'
import mongoose from 'mongoose'
import dotenv from 'dotenv'
import categoryRouter from './routes/categoryRoutes.js'
import productRouter from './routes/productRoutes.js'

dotenv.config()

const app = express()
const dbURI = process.env.MONGO_URI || 'URI'
const host = process.env.HOST || 'http://localhost'
const port = process.env.PORT || 3333

app.use(express.json())
app.use('/categories', categoryRouter)
app.use('/products', productRouter)
mongoose
  .connect(dbURI)
  .then(() => {
    console.log('Connected to MongoDB')
  })
  .catch((error) => {
    console.error('Error connecting to MongoDB:', error)
  })

app.listen(port, () => {
  console.log(`Server is running on ${host}:${port}`)
})
