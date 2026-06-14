const controller = require("../Controller/signup.controller");

console.log("---------------router file loaded------------------")
module.exports = function(router){
    router.post("/signup", controller.signup);
}