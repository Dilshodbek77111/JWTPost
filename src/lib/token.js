const JWT = require('jsonwebtoken')

module.exports = {
    createToken(payload) {
        return JWT.sign(payload, process.env.JWT_SECRET_KEY, { expiresIn: '7d' });
    },

    verifyToken(token) {
        try {
            return JWT.verify(token, process.env.JWT_SECRET_KEY)
        } catch (error) {
            return null
        }
    }
};