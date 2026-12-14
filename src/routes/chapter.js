// import modules
const { bgchap } = require('../models/bhagavadgita.model')

// GET all chapters urls
module.exports = (app, auth) => {
  app.get('/chapters', auth, async (req, res, next) => {
    try {
      const data = await bgchap.find({}, { _id: 0 }).sort({ chapter_number: 1 })
      res.json(data)
    } catch (err) {
      next(err)
    }
  })
}
