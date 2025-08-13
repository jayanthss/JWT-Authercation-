const express = require('express');
const app = express();
const db = require('./db')
const bodyparser = require('body-parser');
const user_rout = require('./routes/user_info')


app.use(bodyparser.json());
app.use('/user',user_rout)




app.get('/start',(req,res)=>{
  res.status(200).send('Server Running @ 3000')
})

app.listen(process.env.PORT,()=>{
  console.log('Server is Running 3000');
})