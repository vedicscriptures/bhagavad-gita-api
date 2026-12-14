// import modules
const gitaslokid = require('../utils/gitaslokid')
const { bgslok } = require('../models/bhagavadgita.model')

// GET particular slok endpoint
module.exports = (app, auth) => {
  app.get('/slok/:ch/:sl', auth, async (req, res, next) => {
    const { ch, sl } = req.params
    if (isNaN(ch) || isNaN(sl)) {
      return res.status(400).json({
        error: 'Invalid request, Plese type valid input'
      })
    }
    try {
      const data = await bgslok.findById(gitaslokid(ch, sl))
      if (!data) {
        return res.status(400).json({ error: 'Chapter or Slok does not exist' })
      }
      res.json(data)
    } catch (err) {
      next(err)
    }
  })
}
