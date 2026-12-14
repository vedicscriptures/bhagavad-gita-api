// import modules
const { bgchap } = require('../models/bhagavadgita.model')

// GET particular chapter endpoint
module.exports = (app, auth) => {
  app.get('/chapter/:ch', auth, async (req, res, next) => {
    const chapter = Number(req.params.ch)
    if (!Number.isInteger(chapter) || chapter < 1 || chapter > 18) {
      return res.status(400).json({
        error: 'Invalid request, Plese type valid input'
      })
    }
    try {
      const data = await bgchap.findOne({ chapter_number: chapter }, { _id: 0 })
      if (!data) {
        return res.status(400).json({
          error: 'This Chapter does not exist Try only 1 to 18'
        })
      }
      res.json(data)
    } catch (err) {
      next(err)
    }
  })
}
