const jwt = require("jsonwebtoken");

async function authentication(req, res, next){
    try{
        const token = req.cookies.accessToken;

        if(!token){
            return res.status(400).json({ success: true, message: "Invalid token"})
        }

        const docoded = jwt.decode(token, process.env.SECRET_KEY);

        req.user = docoded;

        next();
    }catch(err){
        return res.status(500).json({ success: false, message: err.message});
    }
}

module.exports = {
    authentication
}