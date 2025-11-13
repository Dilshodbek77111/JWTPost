const { globalError, ClientError } = require("shokhijakhon-error-handler");
const bcrypt = require("../lib/bcrypt");
const token = require("../lib/token");
const UserModel = require("../models/User.model");
const userValidator = require("../utils/userValidator");


module.exports = {
    async REGISTER(req, res) {
        try {
            let userInfo = req.body;
            await userValidator.validateAsync(userInfo, { abortEarly: false });
            let hashedPassword = await bcrypt.hashPassword(userInfo.password);
            let findUser = await UserModel.findOne({ email: userInfo.email });
            if (findUser) throw new ClientError('Email is already exists', 400);
            let inserUser = await UserModel.create({ ...userInfo, password: hashedPassword });
            let accessToken = token.createToken({ user_id: inserUser._id, userAgent: req.headers["user-agent"] });
            return res.status(201).json({ message: 'User register successfull', accessToken, status: 201 });
        } catch (error) {
            return globalError(error, res);
        }
    },

    async LOGIN(req, res) {
        try {
            let userInfo = req.body;
            let findUser = await UserModel.findOne({ email: userInfo.email });
            if (!findUser) throw new ClientError('User not found ', 404);
            let isMatch = await bcrypt.comparePassword(userInfo.password, findUser.password);
            if (!isMatch) throw new ClientError('User not foundd', 404);
            const accessToken = token.createToken({ id: findUser._id, username: findUser.username, userAgent: req.headers['user-agent'] });
            res.json({ message: "Login successful", accessToken, status: 200 });
        } catch (error) {
            return globalError(error, res);
        }
    }
}