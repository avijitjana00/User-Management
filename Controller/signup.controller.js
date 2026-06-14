const service = require("../Services/signup.service");

async function signup(req, res){
    try{
        const result = await service.signup(req.body);
        
        return res.status(200).json({success: true, message: "Sign up successfull", data: result})
      
    }catch(err){
        return res.status(400).json({success: false, message: err.message})
    }
}

module.exports = {
    signup
}