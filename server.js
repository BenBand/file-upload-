// Acquiring modules
const express = require('express');
const mysql = require('mysql');
const bodyParser = require('body-parser');
const dotenv = require('dotenv');
const storage = require('./config/cloudinary');
const multer = require('multer');

// Creating instance of express
const app = express();
const port = 6455;



// Configuring multer
const upload = multer( {storage} );


// Protecting the database
dotenv.config( {path: './.env'} );

// Setting middleware
app.set('view engine', 'ejs');
app.use(express.static(__dirname + '/public'));
app.use(bodyParser.json());
app.use(express.urlencoded( {extended: true} ));





// Database connection
const connection = mysql.createConnection({
    user: process.env.DATABASE_USER,
    host: process.env.DATABASE_HOST,
    database: process.env.DATABASE_NAME,
    password: process.env.DATABASE_PASSWORD
});

// Catching Database connection error
connection.connect((err) => {
    if(err) throw err
    console.log('Database connected');
})


// Routes ---------------------------

// Rendering the home route
app.get('/', (req, res) => {
    res.render(__dirname + '/views/home.ejs');
});


app.get('/images', (req, res) => {
     connection.query('SELECT * FROM gallery', (err, result) => {
        if(err) {
            console.log(err);
        } else {
            res.render(__dirname + '/views/images.ejs', { images:result});
            //console.log(result);
        }
     });
});


app.get('/upload', (req, res) => {
    res.render(__dirname + '/views/upload.ejs');
});

app.post('/upload', upload.single('file'), async(req, res) => {
    // Aploading an image from and storing it in my DB
    const file = await req.file.path;

    connection.query('INSERT INTO gallery SET ?', {image_url:file}, (err, result) => {
        if(err){
            console.log(err);
        } else {
             console.log('File uploaded successfully');
             res.render(__dirname + '/views/images.ejs');
        }
    });
   
});





// Listening to the port
app.listen(port, () => {
    console.log(`Up and running on port ${port}`)
});