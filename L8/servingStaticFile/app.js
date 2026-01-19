const express = require('express');
const app = express();
const path = require('path');

app.set('view engine','ejs');
app.use(express.urlencoded({extended:true}))
// app.use(express.static('public')); 
app.use(express.static(path.join(__dirname, "public")));

app.get('/',(req,res)=>{
    res.render('home')
})

app.get('/signup',(req,res)=>{
    res.render('signup')
})

app.get('/abcd',(req,res)=>{
    console.log(req.query);
    res.send('signup successfully through get request');
})

app.get('/login',(req,res)=>{
    res.render('login')
})

app.post('/abcd',(req,res)=>{
    console.log(req.body);
    res.send('login successfully through post request');
})

app.get('/profile',(req,res)=>{
    res.render('profile');
})

app.get('/about', (req,res)=>{
    res.render('about');
})

app.get('/blog/new',(req,res)=>{
    res.render('newblog')
})

app.post('/blogs',(req,res)=>{
    console.log(req.body);
    res.send('form submit successfully through post request');
})

app.listen(3000,()=>{
    console.log('server is running successfully on this port: http://localhost:3000');
})