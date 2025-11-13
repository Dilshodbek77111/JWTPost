const { Router } = require('express');
const authRouter = require('./auth.routes');
const authMiddleware = require('../middlewares/auth.middleware');
const postRoutes = require('./posts.routes');
const mainRouter = Router();

mainRouter.use('/auth', authRouter);
mainRouter.use(authMiddleware);
mainRouter.use('/posts', postRoutes);

module.exports = mainRouter;