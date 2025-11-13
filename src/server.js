const dotevn = require('dotenv');
dotevn.config();
const express = require('express');
const mongoose = require('mongoose');
const mainRouter = require('./routes/main.routes');


const app = express();
app.use(express.json());
app.use('/api', mainRouter);

const bootsrap = async () => {
    try {
        await mongoose.connect(process.env.MONGODB_URI);
        const PORT = process.env.PORT || 3000;
        app.listen(PORT, () => console.log(`Server is running on ${PORT}-port`));
    } catch (error) {
        console.log('DB desconnected');
    };
};

bootsrap();