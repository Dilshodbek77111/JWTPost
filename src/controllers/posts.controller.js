const { globalError, ClientError } = require("shokhijakhon-error-handler")
const PostsModel = require("../models/Posts.model")


module.exports = {
    async GET(req, res) {
        try {
            let posts = await PostsModel.find().populate('auther', 'username first_name last_name');
            return res.json({ message: 'successfull', posts, status: 200 });
        } catch (error) {
            globalError(error, res)
        }
    },

    async POST(req, res) {
        try {
            let userId = req.user.id;
            let body = req.body;
            let inserUser = await PostsModel.create({ ...body, auther: userId });
            return res.status(201).json({ message: 'Post create successfull', postId: inserUser._id, status: 201 });
        } catch (error) {
            globalError(error, res)
        }
    },

    async PUT(req, res) {
        try {
            let { id } = req.params;
            let userId = req.user.id;
            let updatePost = req.body;
            let findPost = await PostsModel.findById(id);
            if (!findPost) throw new ClientError('Post not found', 404);
            if (findPost.auther.toString() !== userId) throw new ClientError('You can only update your own posts');
            await PostsModel.findByIdAndUpdate(id, updatePost);
            res.json({ message: 'Post update successfull', postId: findPost._id, status: 200 });
        } catch (error) {
            globalError(error, res)
        }
    },

    async DELETE(req, res) {
        try {
            let { id } = req.params;
            let userId = req.user.id;
            let findPost = await PostsModel.findById(id);
            if (!findPost) throw new ClientError('Post not found', 404);
            if (findPost.auther.toString() !== userId) throw new ClientError('You can only delete your own posts');
            await PostsModel.findByIdAndDelete(id);
            res.json({ message: "Poste delete successfull", postId: findPost._id, status: 200 });
        } catch (error) {
            globalError(error, res)
        }
    }
}