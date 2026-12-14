// import modules
const gitaslokid = require('../utils/gitaslokid')
const { bgslok } = require('../models/bhagavadgita.model')

// GET Random gita Quote
module.exports = (app, auth) => {
  app.get('/slok', auth, async (req, res, next) => {
    try {
      const data = await bgslok.findById(gitaslokid())
      if (!data) return res.status(400).json({ error: 'Data not found' })
      res.json(data)
    } catch (err) {
      next(err)
    }
  })
}
