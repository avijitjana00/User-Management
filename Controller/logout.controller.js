const service = require("../Services/logout.service");

async function logout(req, res) {
    try{
        const result = await service.logout();

        res.clearCookie("accessToken",{
            httpOnly: true,
            secure: false
        })

        return res.status(200).json(result);
    }catch(err){
        return res.status(500).json({succsess: true, message: err.message})
    }
}

module.exports = {
    logout
}