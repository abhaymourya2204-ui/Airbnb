const path = require("path");
const express = require("express");
const db = require("./utils/databaseutils");
const hostrouter = require("./routes/host");
const userrouter = require("./routes/user");
const app = express();

//use ejs 
app.set('view engine','ejs');
app.set("views", path.join(__dirname, "views"));

// ⭐ BODY PARSER — REQUIRED FOR req.body
app.use(express.urlencoded({ extended: true }));
app.use(express.json());

//css
app.use(express.static(path.join(__dirname, "public")));


app.get("/fav", (req, res) => {
    res.render("store/favourite");
}); 

// app.use(userrouter);
app.use(hostrouter);
app.use(userrouter);

//port
const port = 3001;
app.listen(port,(req,res,next)=>{
    console.log(`this is may server http://localhost:${port}`)
});