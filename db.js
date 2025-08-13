const mongoose = require('mongoose');
mongoose.connect(process.env.localhost ,{
  useNewUrlParser:true,
  useUnifiedTopology:true
}).then(()=>{
  console.log('MongoDB is Connected');
}).catch(err=>console.log('MongoDB Error'))


