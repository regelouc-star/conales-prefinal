module.exports = (sequelize, Datatypes) => {
  const Booking = sequelize.define("Booking", {
    BookingDate: {
      type: Datatypes.INTEGER,
      allowNull: false,
    },
    SeatNumber: {
      type: Datatypes.INTEGER,
      allowNull: false,
    },
    status: {
      type: Datatypes.STRING,
      allowNull: false,
    },
  });
  Booking.associete = (models) => {
    Booking.hasMany(models.Flight);
    Booking.belongsTo(models.Passenger);
  };

  return Booking;
};
