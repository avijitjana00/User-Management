const controller = require("../Controller/logout.controller");

module.exports = function(router){
    router.post("/logout", controller.logout);

}