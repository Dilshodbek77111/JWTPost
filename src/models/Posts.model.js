const { Schema, model, default: mongoose } = require('mongoose');


const postsSchema = new Schema({
    title: {
        type: String,
        required:true,
        trim: true
    },

    description: {
        type: String,
        required: true,
        trim: true
    },

    auther: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'users',
        required: true
    }
}, {
    versionKey: false,
    timestamps: true
});

module.exports = model('posts', postsSchema);