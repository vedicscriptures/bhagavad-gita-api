// importing required modules
const express = require('express')
const mongoose = require('mongoose')
const RateLimit = require('express-rate-limit')

// importing environment variables
require('dotenv').config()

// api settings
const app = express()
app.use((req, res, next) => {
  res.setHeader('Access-Control-Allow-Origin', '*')
  next()
})
app.set('trust proxy', 1)
app.use(express.json())
app.use(express.urlencoded({ extended: true }))
// set up rate limiter: maximum of five requests per minute
const limiter = RateLimit({
  windowMs: 60 * 1000, // 1 minute
  max: 5
})

// apply rate limiter to all requests
app.use(limiter)

// import routes
require('./routes')(app)

app.use((err, req, res, next) => {
  console.error(err)
  if (res.headersSent) return next(err)
  res.status(500).json({ error: 'Technical Error' })
})

// Start accepting requests after the database is connected.
const PORT = process.env.PORT || 8080
mongoose
  .connect(process.env.MONGODBURI)
  .then(() => {
    console.info('✅ Connected to MONGO DB...')
    const server = app.listen(PORT, () =>
      console.info(`✅ Server is Listening on Port : ${server.address().port}`)
    )
  })
  .catch(err => {
    console.error(err)
    process.exitCode = 1
  })
