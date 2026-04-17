const express = require("express");
const userrouter = express.Router();
const path = require("path");

const homecontrolers = require('../controllers/home'); 

userrouter.get("/", homecontrolers.gethomes);

module.exports = userrouter;


