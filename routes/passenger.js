const express = require("express");
const router = express.Router();

//import model
const { Passenger } = require("../models");
const { where } = require("sequelize");

//routes
//add new passenger
router.post("/new", async (req, res) => {
  try {
    //add new passenger
    const passenger = req.body;
    await Passenger.create(passenger);
    res.status(200).send({
      message: "Successfully created",
    });
  } catch (error) {
    res.status(500).send({
      message: "An error occured during adding new passenger",
      error,
    });
  }
});

//get all passenger
router.get("/", async (req, res) => {
  try {
    const listOfPassenger = await Passenger.findAll();
    res.status(200).json(listOfPassenger);
  } catch (error) {
    res.status(500).send({
      message: "An error occured while retrieving patient data.",
      error,
    });
  }
});
//update a user
router.put("/:id", async (req, res) => {
  try {
    //get the id
    const id = req.params.id;
    const { fullname, email, phone } = req.body;
    const updatePassenger = await Passenger.update(
      {
        fullname: fullname,
        email: email,
        phone: phone,
      },
      { where: { id: id } }
    );
    res.status(200).send({
      message: "successfully updated",
      data: updatePassenger,
    });
  } catch (error) {
    res.status(500).send({
      message: "an err",
    });
  }
});

module.exports = router;
