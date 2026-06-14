const service = require("../Services/login.service");


async function login(req, res) {
       try{
             const result = await service.login(req.body);

            res.cookie(
                "accessToken",
                result?.token,
                {
                    httpOnly: true,
                    secure: false,
                    maxAge: 24 * 60* 60 * 1000
                }
            );

            return res.status(200).json({ success: true, message: "login successfull", data: result.data})
       }catch(err){
            return res.status(400).json({ success: false, message: err.message});
       }
}

module.exports = {
    login
}