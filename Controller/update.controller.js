const service = require("../Services/update.service")

async function updateuser(req, res){
    try{
        const userId = req.user.id;

        const result = await service.updateUser(userId, req.body)

        return res.status(200).json({ success: true, message: "User details updated successfully", data: result});
    }catch(error){
        return res.status(500).json({ success: false, message: error.message})
    }
}

module.exports = {
    updateuser
}