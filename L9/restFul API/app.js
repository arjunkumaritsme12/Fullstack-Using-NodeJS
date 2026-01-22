const express = require('express');
const app = express();
const path = require('path');

const users = require('./data/users');

app.use(express.static(path.join(__dirname, 'public')));

app.set('view engine', 'ejs');

app.get('/', (req,res)=>{
    res.send("First API");
})

app.get('/home', (req,res)=>{
    res.render('home');
})

app.get('/users',(req,res)=>{
    res.render('index', {users});
})
app.listen(8000,()=>{
    console.log("Server is running successfully on this port: http://localhost:8000");
})