//ejs, pug, 

const express = require('express');
const app = express();
const path = require('path');

app.set('view engine', 'ejs');

app.get('/', (req,res)=>{
    res.send("Home Page");
})

app.get('/about', (req,res)=>{
    res.send("<h1> About Page </h1>");
})

const loc = path.join(__dirname, 'index.html')
app.get('/abc', (req,res)=>{
    res.sendFile(loc);
})

app.get('/product', (req,res)=>{
    res.render('hello');
})

app.get('/payment', (req,res)=>{
    res.render('payment');
})

const todos = ["hello", "this", "is", "unique", "game"]
app.get('/todos', (req,res)=>{
    res.render('todo, {todos}');
})

app.listen(3000, ()=>{
    console.log("Server running Sucessfully on this port http://localhost:3000/")
})