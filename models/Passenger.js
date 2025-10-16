module.exports = (sequelize, Datatypes) => {
  const Passenger = sequelize.define("Passenger", {
    fullname: {
      type: Datatypes.STRING,
      allowNull: false,
    },
    email: {
      type: Datatypes.STRING,
      allowNull: false,
    },
    phone: {
      type: Datatypes.STRING,
      allowNull: false,
    },
  });
  Passenger.associete = (models) => {
    Passenger.hasMany(models.Booking);
  };

  return Passenger;
};
