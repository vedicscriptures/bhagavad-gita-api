// import modules
const gitaslokid = require('../utils/gitaslokid')
const { bgslok } = require('../models/bhagavadgita.model')
const renderSVG = require('../utils/renderSVG')

// GET slok svg urls
module.exports = (app, auth) => {
  app.get('/gita.svg', auth, async (req, res, next) => {
    const { ch, sl } = req.query
    const random = ch === undefined && sl === undefined
    const chapterOnly = !isNaN(ch) && sl === undefined
    const specific = !isNaN(ch) && !isNaN(sl)
    if (!random && !chapterOnly && !specific) {
      return res.status(400).json({
        error: 'Invalid request, Plese type valid input'
      })
    }
    try {
      const data = await bgslok.findById(gitaslokid(ch, sl))
      if (!data) {
        return res.status(400).json({ error: 'Chapter or Slok does not exist' })
      }
      res.set({
        'Content-Type': 'image/svg+xml',
        'Cache-Control': 'public, max-age=600'
      })
      res.send(renderSVG(data))
    } catch (err) {
      next(err)
    }
  })
}
