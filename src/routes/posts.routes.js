const { Router } = require('express');
const postsController = require('../controllers/posts.controller');
const postRoutes = Router();

postRoutes.get('/', postsController.GET)
postRoutes.post('/create', postsController.POST)
postRoutes.put('/update/:id', postsController.PUT)
postRoutes.delete('/delete/:id', postsController.DELETE)

module.exports = postRoutes