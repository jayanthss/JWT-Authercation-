const express = require('express');
const rout = express.Router();
const user_schma = require('./../models/users_schma');
const {jwt_auth_middleware,generate_jwt} =require('./../jwt')

rout.post('/signup',async(req,res)=>{
  try{
  const from_user = req.body;
  const check = new user_schma(from_user);
  const save_DB = await check.save();
  
  const payload = {
    id:save_DB.id,
    username:save_DB.username
  }
  const token =  generate_jwt(payload)

  res.status(200).json({response:save_DB,token:token})
  }catch(err){
    console.log(`Error in /signup ${err}`)
    res.status(500).json({error:err})
  }
});

rout.post('/login',jwt_auth_middleware,async(req,res)=>{
  try{
    const data = await user_schma.findById(req.user.id);
    res.status(200).json({data})
  }catch(err){
    console.log(`error /login ${err}`);
    res.status(400).json({err})
  }
});


module.exports = rout;