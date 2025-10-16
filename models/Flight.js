module.exports = (sequelize, Datatypes) => {
  const Flight = sequelize.define("Flight", {
    flight_number: {
      type: Datatypes.DECIMAL(5, 4),
      allowNull: false,
    },
    departure: {
      type: Datatypes.STRING,
      allowNull: false,
    },
    arrival: {
      type: Datatypes.STRING,
      allowNull: false,
    },
    DepartureTime: {
      type: Datatypes.DECIMAL(5, 4),
      allowNull: false,
    },
    ArrivalTime: {
      type: Datatypes.DECIMAL(5, 4),
      allowNull: false,
    },
    AvailableSeat: {
      type: Datatypes.DECIMAL(5, 4),
      allowNull: false,
    },
    price: {
      type: Datatypes.DECIMAL(10, 3),
      allowNull: false,
    },
  });
  Flight.associete = (models) => {
    Flight.belongsTo(models.Booking);
  };

  return Flight;
};
