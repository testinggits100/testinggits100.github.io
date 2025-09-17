const express = require('express');
const path = require('path');

const app = express();
const PORT = process.env.PORT || 3000;

// Set up static file serving
app.use(express.static('public'));

// Set up view engine
app.set('view engine', 'ejs');
app.set('views', path.join(__dirname, 'views'));

// Routes
app.get('/', (req, res) => {
    res.render('index', { 
        title: 'Home',
        currentPage: 'home'
    });
});

app.get('/about/lunabotics', (req, res) => {
    res.render('lunabotics', { 
        title: 'Lunabotics - SEDS',
        currentPage: 'lunabotics'
    });
});

app.get('/about/nest', (req, res) => {
    res.render('nest', { 
        title: 'NEST - SEDS',
        currentPage: 'nest'
    });
});

app.get('/about/suits', (req, res) => {
    res.render('suits', { 
        title: 'SUITS - SEDS',
        currentPage: 'suits'
    });
});

app.get('/about/astronomy', (req, res) => {
    res.render('astronomy', { 
        title: 'Astronomy - SEDS',
        currentPage: 'astronomy'
    });
});

app.get('/about/nurover', (req, res) => {
    res.render('nurover', { 
        title: 'NURover - SEDS',
        currentPage: 'nurover'
    });
});

app.get('/about', (req, res) => {
    res.render('about', { 
        title: 'About Us',
        currentPage: 'about'
    });
});

app.get('/events', (req, res) => {
    res.render('events', { 
        title: 'Events',
        currentPage: 'events'
    });
});

app.get('/contact', (req, res) => {
    res.render('contact', { 
        title: 'Contact',
        currentPage: 'contact'
    });
});

app.listen(PORT, () => {
    console.log(`Server is running on port ${PORT}`);
}); 