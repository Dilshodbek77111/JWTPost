const { ClientError, globalError } = require("shokhijakhon-error-handler");
const { verifyToken } = require("../lib/token");
const UserModel = require("../models/User.model");



module.exports = async (req, res, next) => {
    try {
        const token = req.headers.token;
        if (!token) throw new ClientError('Unauthorized', 401);
        const tokenData = verifyToken(token);
        if (!tokenData) throw new ClientError('Invalid or expired token');
        const findUser = await UserModel.findById(tokenData.id);
        if (!findUser) throw new ClientError('Unauthorized', 401);
        if (req.headers["user-agent"] != tokenData.userAgent) throw new ClientError('Invalid or expired token');
        req.user = tokenData
        return next()
    } catch (error) {
        return globalError(error, res);
    }
}