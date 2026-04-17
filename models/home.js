const db = require("../utils/databaseutils");

module.exports = class Home {
    constructor(name, price, address, rating, imageUrl, description, id = null) {
        this.name = name;
        this.price = price;
        this.address = address;
        this.rating = rating;
        this.imageUrl = imageUrl;
        this.description = description;
        this.id = id;

    }

    save() {
        return db.execute(
            `INSERT INTO homes (name, price, address, rating, imageUrl, description)
             VALUES (?, ?, ?, ?, ?, ?)`,
            [this.name,
            this.price,
            this.address,
            this.rating,
            this.imageUrl,
            this.description
            ]
        );
    }

    static fetchAll() {
        return db.execute("SELECT * FROM homes");
    }

    static getById(id) {
        return db.execute(
            "SELECT * FROM homes WHERE id = ?",
            [id]
        );
    }

 static updateById(id, name, price, address, rating, imageUrl, description) {
    return db.execute(
        `UPDATE homes 
         SET name=?, price=?, address=?, rating=?, imageUrl=?, description=? 
         WHERE id=?`,
        [name, price, address, rating, imageUrl, description, id]
    );
}

};
