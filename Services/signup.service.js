const { promisePool } = require("../Database/db.config");
const bcrypt = require("bcrypt");

async function signup(body){
    try{
        const {firstName, lastName, age, email, password, isActive} = body;

        const [userCheck] = await promisePool.execute(`SELECT email from User where email = ?`, [email]);

        if(userCheck?.length){
            throw new Error("User already exist");
        }

        const hashPasword = await bcrypt.hash(password, 10);

        const [result] = await promisePool.execute(`INSERT INTO User(firstName, lastName, age, email, password, isActive) VALUES(?, ?, ?, ?, ?, ?)`, [firstName, lastName, age, email, hashPasword, true]);
        
        return [];
    }catch(err){
        throw err;
    }
}

module.exports = {
    signup
}