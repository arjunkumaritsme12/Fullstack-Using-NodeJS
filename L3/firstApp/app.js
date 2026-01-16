const express = require('express');
const app = express();

app.get('/', (req,res)=>{
    res.send("Hello guys, This is my first app.");
});

app.listen(3000, ()=>{
    console.log("Server running sucessfully on http://localhost:3000/");
});