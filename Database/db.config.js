const mysql = require("mysql2");

const pool = mysql.createPool({
    host: process.env.DB_HOST,
    user: process.env.DB_USER,
    password: process.env.DB_PASSWORD,
    database: process.env.DB_NAME,
    port: process.env.DB_PORT,
    waitForConnections: true,
    connectionLimit: 60
})

const promisePool = pool.promise();

async function datbaseConnectionCheck(){
    try{
        const connection = await promisePool.getConnection();
        console.log("Mysql datbase connection successfull...");
        connection.release();
    }catch(error){
        console.log("Error while connecting to database", error.message);
        process.exit(1);
    }
}

module.exports = {
    promisePool,
    datbaseConnectionCheck
}