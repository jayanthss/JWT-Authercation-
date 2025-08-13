const mongoose = require('mongoose');
const bcrypt = require('bcrypt');
const user_blueprint = new mongoose.Schema({
  username:{type:String,required:true},
  password:{type:String,required:true},
  name:String,
  email:String,
  mobile:Number
});




user_blueprint.pre('save',async function (next){
  const users = this ;
  if(!users.isModified('password')) return next();

  try{
    const salt = await bcrypt.genSalt(10);
    const hash_password = await bcrypt.hash(users.password , salt);
    users.password = hash_password;
    next()
  }catch(err){
    return next(err)
  }

});

user_blueprint.methods.compared_password = async function(user_password){
  try{
  const ismatch = await bcrypt.compare(user_password,this.password);
  return ismatch
  }catch(err){
    throw err
  }
}




const user_schma = mongoose.model('user_schma',user_blueprint,'user_details');
module.exports = user_schma