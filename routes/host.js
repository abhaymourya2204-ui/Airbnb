const express = require("express");
const path = require("path");
const hostrouter = express.Router();

const homecontrolers = require('../controllers/home');

hostrouter.get("/add-home", homecontrolers.getaddhome);

hostrouter.get("/host-home",homecontrolers.gethosthomes);

hostrouter.post("/add-home",homecontrolers.postgetaddhome);



hostrouter.get("/home-List",homecontrolers.gethomeList);

hostrouter.get("/home/:id",homecontrolers.gethomeDetails);

hostrouter.get("/host/edit/:id",homecontrolers.getedithome);

hostrouter.post("/host/edit", homecontrolers.postedithome);


module.exports = hostrouter;

