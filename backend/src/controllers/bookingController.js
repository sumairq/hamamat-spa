const Booking = require("../models/Booking");
const Service = require("../models/Service");

exports.createBooking = async (req, res) => {
  try {
    const { serviceId, date, timeSlot, notes } = req.body;

    const service = await Service.findById(serviceId);
    if (!service)
      return res.status(404).json({ message: "Service not found." });

    // Check if the slot is already taken
    const conflict = await Booking.findOne({
      service: serviceId,
      date: new Date(date),
      timeSlot,
      status: { $ne: "cancelled" },
    });
    if (conflict) {
      return res
        .status(409)
        .json({ message: "That time slot is already booked." });
    }

    const booking = await Booking.create({
      user: req.user._id,
      service: serviceId,
      date: new Date(date),
      timeSlot,
      notes,
      totalPrice: service.price,
    });

    await booking.populate(["user", "service"]);
    res.status(201).json(booking);
  } catch (err) {
    res.status(400).json({ message: err.message });
  }
};

exports.myBookings = async (req, res) => {
  try {
    const bookings = await Booking.find({ user: req.user._id })
      .populate("service")
      .sort({ date: -1 });
    res.json(bookings);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

exports.availableSlots = async (req, res) => {
  try {
    const { serviceId, date } = req.query;
    if (!serviceId || !date) {
      return res
        .status(400)
        .json({ message: "serviceId and date are required." });
    }

    const allSlots = [
      "10:00 AM",
      "11:00 AM",
      "12:00 PM",
      "01:00 PM",
      "02:00 PM",
      "03:00 PM",
      "04:00 PM",
      "05:00 PM",
      "06:00 PM",
    ];

    const taken = await Booking.find({
      service: serviceId,
      date: new Date(date),
      status: { $ne: "cancelled" },
    }).select("timeSlot");

    const takenSlots = taken.map((b) => b.timeSlot);
    const available = allSlots.filter((s) => !takenSlots.includes(s));

    res.json({ available, taken: takenSlots });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

exports.cancelBooking = async (req, res) => {
  try {
    const booking = await Booking.findOne({
      _id: req.params.id,
      user: req.user._id,
    });
    if (!booking)
      return res.status(404).json({ message: "Booking not found." });
    if (booking.status === "cancelled") {
      return res.status(400).json({ message: "Booking already cancelled." });
    }

    booking.status = "cancelled";
    await booking.save();
    res.json(booking);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

exports.getAllBookings = async (req, res) => {
  try {
    const bookings = await Booking.find()
      .populate("user", "name email phone")
      .populate("service", "name price duration")
      .sort({ date: -1 });
    res.json(bookings);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

exports.updateStatus = async (req, res) => {
  try {
    const { status } = req.body;
    const booking = await Booking.findByIdAndUpdate(
      req.params.id,
      { status },
      { new: true, runValidators: true },
    ).populate(["user", "service"]);
    if (!booking)
      return res.status(404).json({ message: "Booking not found." });
    res.json(booking);
  } catch (err) {
    res.status(400).json({ message: err.message });
  }
};
