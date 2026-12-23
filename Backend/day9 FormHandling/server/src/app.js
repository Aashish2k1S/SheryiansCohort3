const express = require('express');
const uploadRouter = require('./routes/file.route');
const cors = require('cors');


const app = express();

app.use(express.json());
app.use(cors({origin: 'http://localhost:5173'}));


app.get('/', (req, res) => {
    res.send('Hello World');
});

app.use('/file', uploadRouter);

module.exports = app;