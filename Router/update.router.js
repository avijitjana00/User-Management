
const middleware = require("../middleware/auth.middleware");
const controller = require("../Controller/update.controller");

module.exports = function(router){
    router.put("/update", middleware.authentication, controller.updateuser);
}