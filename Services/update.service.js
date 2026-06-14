
const { promisePool } = require("../Database/db.config")

async function updateUser(userId, body){
    try{
        const {firstName, lastName, age} = body;

        const user = await promisePool.execute(`SELECT id from User where id = ?`, [userId]);

        if(!user.length){
            throw new Error("User not found")
        }

        await promisePool.execute(`UPDATE User SET firstName = ?, lastName =  ?, age = ? where id = ?`, [firstName, lastName, age, userId]);
        
        const [updatedUser] = await promisePool.execute(`SELECT id, firstName, lastName, email, age, createdAt, updatedAt from User where id = ?`, [userId])

        return updatedUser[0];
    }catch(err){
        throw err;
    }
}

module.exports = {
    updateUser
}