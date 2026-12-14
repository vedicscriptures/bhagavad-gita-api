const { RateLimiterMemory } = require('rate-limiter-flexible')
const user = require('../models/user.model')

const rateLimiter = new RateLimiterMemory({
  points: 1000,
  duration: 24 * 60 * 60
})

const auth = async (req, res, next) => {
  const token = req.headers['x-api-key'] || req.query.api_key
  try {
    const data =
      typeof token === 'string' && token ? await user.findById(token) : null
    if (!data) {
      return res.status(401).json({
        error: 'Invalid api key or given is not provided!',
        message:
          'Read the documentation about authentication at https://vedicscriptures.github.io/api-reference/authentication'
      })
    }

    const cost = 1000 / data.count
    const result = await rateLimiter.consume(token, cost).catch(error => {
      if (error instanceof Error) throw error
      return error
    })
    res.set({
      'X-RateLimit-Limit': data.count,
      'X-RateLimit-Remaining': result.remainingPoints / cost,
      'X-RateLimit-Reset': new Date(Date.now() + result.msBeforeNext)
    })
    if (result.consumedPoints > 1000) {
      return res.status(429).send({
        error:
          'You have exceeded your per day requests limit. If you need more limit kindly visit https://github.com/vedicscriptures/bhagavad-gita-api/discussions/6'
      })
    }
    next()
  } catch (err) {
    next(err)
  }
}
module.exports = auth
