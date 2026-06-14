const controller = require("../Controller/login.controller");

module.exports = function(router){
    router.post("/login", controller.login);
}