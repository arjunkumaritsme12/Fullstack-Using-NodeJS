const express = require('express')
const app = express();

app.get('/', (req, res) => {
    res.send("Home Page");
})

app.get('/about', (req, res) => {
    res.send("About Section");
})

app.get('/Contact', (req, res) => {
    res.send("Contact Page");
})

app.get('/service', (req, res) => {
    res.send("Service Section");
})

app.get('/products', (req, res) => {
    res.send("Prduct Section");
})

// app.get('/product/1', (req, res) => {
//     res.send("Product1");
// })
// app.get('/product/2', (req, res) => {
//     res.send("Product2");
// })

app.get('/products/:x', (req,res) =>{
    console.log(req.params);
    res.send("OKK!");
})

app.get('/getData', (req,res) =>{
    console.log(req.query);
    res.send("OKK Get Data!");
})

const movies = [
    {
        name: 'avanger',
        rating: '9.2',
        duration: '3 Hours'
    },
    {
        name: 'pushpa',
        rating: '8.3',
        duration: '2.5 Hours'
    },
    {
        name: 'Dhurandhar',
        rating: '8.0',
        duration: '3 Hours'
    },
    {
        name: 'Spring fever',
        rating: '6.9',
        duration: '4 Hours',
    }
]

app.get('/getmovies', (req,res) => {
    console.log(req.query);
    let name = req.query.name;

    let data = movies.find((item) => item.name == name)
    if(data){
        res.json(data);
    } else {
        res.send("Movie Not Found!");
    }

    res.send("OKK Get Movie!");
})

app.get('/cat', (req,res) => {
    res.send("Meeoowe 1");
})
app.get('/cat', (req,res) => {
    res.send("Meeoowe 2");
})

// IN EXPRES 4 VERSION :-

// app.get('*', (req,res)=>{
//     res.send("404 Page Not Found!");
// })

app.get(/.*/, (req,res)=>{
    res.send("404 Page Not Found!");
})

app.listen(3300, ()=> {
    console.log("Server is running Successfully on this port http://localhost:3300/");
})