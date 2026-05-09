require('dotenv').config();
const express = require('express');
const app = express();
const  port= process.env.PORT;

app.get('/', (req, res) => {
  res.send('Hello World!');
});

app.listen(port, () => {
  console.log(`Server is running on port ${port}`);
});

app.get('/login',(req, res) =>{
    res.send('Login Page');
})