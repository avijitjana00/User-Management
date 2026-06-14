const jwt = require("jsonwebtoken");
const bcrypt = require("bcrypt");
const { promisePool } = require("../Database/db.config")

async function login(body){
    try{
        const { email, password } = body;

        const [verifyEmail] = await promisePool.execute(`SELECT id, email, password from User where email = ? `, [email]);

        const user = verifyEmail[0];

        if(user?.email !== email){
            throw new Error("Invalid email and password");
        }

        const verifyPassword = await bcrypt.compare(password, user?.password);
        if(!verifyPassword){
            throw new Error("Invalid email and password");
        }

        const token = jwt.sign({id: user?.id, email: user?.email}, process.env.SECRET_KEY, {expiresIn: '1D'});

        return {
            token,
            data:{
                id: user.id,
                email: user.email
            }

        }


    }catch(err){
        throw err;
    }
}

module.exports = {
    login
}