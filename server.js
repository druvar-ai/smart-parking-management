const express = require("express");
const mysql = require("mysql2");
const cors = require("cors");

const app = express();

app.use(cors());
app.use(express.json());

const db = mysql.createConnection({
    host: "localhost",
    user: "root",
    password: "SQLprojects123", // replace with your password
    database: "smart_parking"
});

db.connect((err) => {
    if (err) {
        console.log(err);
    } else {
        console.log("MySQL Connected");
    }
});


// Add Owner
app.post("/addOwner", (req, res) => {

    const { name, phone } = req.body;

    const sql = "INSERT INTO owners (name, phone) VALUES (?, ?)";

    db.query(sql, [name, phone], (err, result) => {

        if (err) {
            return res.status(500).json(err);
        }

        res.json({
            ownerId: result.insertId
        });

    });

});


// Add Vehicle
app.post("/addVehicle", (req, res) => {

    const { owner_id, vehicle_number, vehicle_type } = req.body;

    const sql = `
        INSERT INTO vehicles
        (owner_id, vehicle_number, vehicle_type)
        VALUES (?, ?, ?)
    `;

    db.query(sql,
        [owner_id, vehicle_number, vehicle_type],
        (err, result) => {

        if (err) {
            return res.status(500).json(err);
        }

        res.json({
            vehicleId: result.insertId
        });

    });

});


// Add Parking
app.post("/addParking", (req, res) => {

    const { vehicle_id, slot_number } = req.body;

    const sql = `
        INSERT INTO parking
        (vehicle_id, slot_number)
        VALUES (?, ?)
    `;

    db.query(sql,
        [vehicle_id, slot_number],
        (err, result) => {

        if (err) {

            if (err.code === "ER_DUP_ENTRY") {
                return res.status(400).json({
                    message: "Parking Slot Already Occupied"
                });
            }

            return res.status(500).json(err);
        }

        res.json({
            message: "Parking Added"
        });

    });

});

app.listen(3000, () => {
    console.log("Server Running on Port 3000");
});