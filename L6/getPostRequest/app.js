const express = require('express');
const app = express();

app.set('view engine', 'ejs');

app.get('/', (req,res)=>{
    res.send("Home Page");
})

app.get('/signup', (req,res)=>{
    res.render('signup');
})

app.get('/abcd', (req,res)=>{   
    res.send(req.query);
})
app.listen(5000, ()=>{
    console.log("Server running Successfully on this port http://localhost:5000");
})