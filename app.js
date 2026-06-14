require("dotenv").config();

const express = require("express");
const { datbaseConnectionCheck } = require("./Database/db.config.js");
const cookieParser = require("cookie-parser");
const router = express.Router();

const app = express();

app.use(express.json());
app.use(cookieParser())

const PORT = process.env.PORT || 5000;

app.get("/",(req, res)=>{
    res.send("Backend applicatio is running...");
})

require("./Router/update.router.js")(router);
require("./Router/logout.router.js")(router);
require("./Router/login.router.js")(router);
require("./Router/signup.router.js")(router);
app.use("/", router);


async function startServer(){
    try{
        await datbaseConnectionCheck();

        app.listen(PORT, ()=>{
            console.log(`Server is running on http://localhost:${PORT}`)
        })
    }catch(error){
        console.log("Error while starting backend server...", error.message)
    }
}

startServer();