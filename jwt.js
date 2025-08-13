const jwt = require('jsonwebtoken');
require('dotenv').config();
const generate_jwt = (userdata)=>{
  return jwt.sign(userdata , process.env.key)
}



const jwt_auth_middleware = async function (req,res,next) {
  const authorize = req.headers.authorization;
  if(!authorize) return res.status(401).json({err:'token not found'});

  const token = req.headers.authorization.split(' ')[1]

  try{
    const decode =  jwt.verify(token,process.env.key);
    req.user = decode;
    next()
  }catch(err){
    console.log(`error token ${err}`);
    res.status(500).json({errr:'invaild usernme or password'})
  }
}


module.exports = {jwt_auth_middleware,generate_jwt}