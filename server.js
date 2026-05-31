const e = require('express');
const express = require('express');
const { request } = require('http');
const path = require('path');

const app = express();
const PORT = 3000;

app.use(express.static(path.join(__dirname, 'public')));


app.get('/', (request, response) => {
    response.sendFile(path.join(__dirname, 'index.html'));

});

app.listen(PORT, () => {
    console.log('server is running on port: ' + PORT);


});