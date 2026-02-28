require('dotenv').config();
const express = require('express');
require('./config/db.config');

const app = express();

app.set('view engine', 'ejs');
app.use(express.urlencoded());
app.use(express.static(__dirname))

app.use('/', require('./routes/'));

app.listen(process.env.PORT_NUMBER, err => {
    if (err) {
        console.log("Server is not Started...", err);
        return;
    }

    console.log("Server is started...")
})