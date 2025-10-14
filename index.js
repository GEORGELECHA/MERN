const express = require('express'); // import express using common JS method

//initialize the app

const app = express();

// create a server/ package a server and routing

app.get('/', (req, res) => {
    res.send("Hello word? This is your first code in express? Then tell us something you wish to.");
});


app.get('/about-us', (req, res) => {
    res.send("About us page");
});


app.get('/why-us', (req, res) => {
    res.send('Why Choose us page!');
});


app.post('/contact', (req, res) => {
    res.send("Contact us page");
});



// setup the middleware
app.use((req, res, next) => {
    console.log(`${req.method} ${req.url}`);
    next();
})


app.listen(3000, () => {
    console.log("Server is running on url: http://localhost:3000");

});


