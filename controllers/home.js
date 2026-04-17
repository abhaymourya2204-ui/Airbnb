//mvc
const path = require("path");
const fs = require("fs");

const Home = require("../models/home")

//addhome.ejs in host
exports.getaddhome = (req, res, next) => {
    console.log(req.method);
    //use ejs file further
    res.render("host/addhome", { pagetittle: 'add home' });
}

//hosthomes.ejs in store
exports.gethosthomes = (req, res, next) => {
    console.log(req.method, req.body);
    const registerhome = Home.fetchAll().then(([registerhome]) => {
        res.render("store/hosthomes", { registerhome: registerhome, pagetittle: 'host homes' });
    })

}

exports.gethomeList = (req, res, next) => {
    console.log(req.method);
    const registerhome = Home.fetchAll().then(([registerhome]) => {
        res.render("store/homeList", { registerhome: registerhome, pagetittle: 'home list' });

    });

}

exports.postgetaddhome = (req, res, next) => {
    console.log("request details", req.body);
    //fake data
    const home = new Home(
        req.body.name,        // House name
        req.body.price,       // Price per night
        req.body.address,     // Location
        req.body.rating,      // Rating
        req.body.imageUrl,    // Photo URL
        req.body.description, // Description
        null
    );
    home.save();

    res.redirect('/');

}


exports.gethomes = (req, res, next) => {
    const registerhome = Home.fetchAll().then(([registerhome]) => {
        res.render('store/home', {
            registerhome: registerhome,
            pagetittle: 'airbnb home'
        });
        console.log(registerhome);

    })

}




exports.gethomeDetails = (req, res, next) => {
   //getting for homeid
const homeId = req.params.id;
    
    Home.getById(homeId).then(([rows]) => {
        if (rows.length === 0) {
           
            return res.redirect("/");
        }
    
        // ✅ PRINT IN TERMINAL (LIKE YOU WANT)
        else {
            console.log(rows[0]);

            res.render("store/homeDetails", {
                   home: rows[0],
                pagetitle: "Home Details"
            });
        }
    })
        .catch(err => console.log(err));


}


//edit home
exports.getedithome= (req,res,next)=>{
    const homeId = req.params.id;
    

    
    // Home.getById(homeId).then(([rows]) => {
           Home.getById(homeId).then(([rows]) =>{
        if (rows.length === 0) {
           
            return res.redirect("/");
        }
    
        // ✅ PRINT IN TERMINAL (LIKE YOU WANT)
        else {
            console.log(rows[0]);
           

            res.render("host/edit", {
                   home: rows[0],
                pagetitle: "Edit Home"
            });
        }
    })
        .catch(err => console.log(err));
}

// UPDATE HOME (POST)
exports.postedithome = (req, res, next) => {
    const { id, name, price, address, rating, imageUrl, description } = req.body;

    Home.updateById(id, name, price, address, rating, imageUrl, description)
        .then(() => {
            res.redirect("/home-List");
        })
        .catch(err => console.log(err));
};
