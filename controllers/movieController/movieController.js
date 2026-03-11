const Movie = require('../../models/movieModel/movie');
const Theater = require('../../models/theaterModel/theater');
const Screen = require('../../models/screenModel/screen');
const Show = require('../../models/showModel/show');
const Ticket = require('../../models/ticketModel/ticket');

const dashboard = async (req, res) => {
  const movies = await Movie.find();
  const theaters = await Theater.find();
  const shows = await Show.find().populate('movie').populate('screen');
  res.render('pages/dashboard', { movies, theaters, shows });
};

// User dashboard (only for non-admin users)
const userDashboard = async (req, res) => {
  const tickets = await Ticket.find({ user: req.session.user._id }).populate({ path: 'show', populate: { path: 'movie' } });
  res.render('pages/user-dashboard', { tickets });
};

const movies = async (req, res) => {
  const movies = await Movie.find();
  res.render('pages/movie', { movies });
};

const addMovie = async (req, res) => {
  await Movie.create(req.body);
  res.redirect('/movies');
};

const theaters = async (req, res) => {
  const theaters = await Theater.find();
  res.render('pages/theater', { theaters });
};

const addTheater = async (req, res) => {
  await Theater.create(req.body);
  res.redirect('/theaters');
};

const seatPage = async (req, res) => {
  const show = await Show.findById(req.params.id)
    .populate('movie')
    .populate('screen');

  res.render('pages/seats', { show });
};

const addScreen = async (req, res) => {
  await Screen.create(req.body);
  res.redirect('/theaters');
};

const bookSeats = async (req, res) => {
  const { seats } = req.body;
  const show = await Show.findById(req.params.id);

  await Ticket.create({
    user: req.session.user._id,
    show: show._id,
    seatNumber: seats.join(',')
  });

  show.bookedSeats.push(...seats);
  await show.save();

  res.redirect('/dashboard');
};

const tickets = async (req, res) => {
  const tickets = await Ticket.find({ user: req.session.user._id });
  res.render('pages/tickets', { tickets });
};

const shows = async (req, res) => {
  const shows = await Show.find().populate('movie').populate('screen');
  const movies = await Movie.find();
  const screens = await Screen.find().populate('theater');
  res.render('pages/show', { shows, movies, screens });
};

const addShow = async (req, res) => {
  await Show.create(req.body);
  res.redirect('/shows');
};

const ticketPage = async (req, res) => {
  const tickets = await Ticket.find({ user: req.session.user._id }).populate({
    path: 'show',
    populate: { path: 'movie' }
  });
  res.render('pages/tickets', { tickets });
};

const editTicket = async (req, res) => {
  const ticket = await Ticket.findById(req.params.id).populate({ path: 'show', populate: { path: 'movie' } });
  if (!ticket) return res.redirect('/tickets');
  // ensure the user owns the ticket
  if (String(ticket.user) !== String(req.session.user._id)) return res.redirect('/tickets');

  // Prepare current seats as array
  const currentSeats = ticket.seatNumber ? ticket.seatNumber.split(',') : [];

  res.render('pages/ticket-edit', { ticket, currentSeats });
};

const updateTicket = async (req, res) => {
  const ticket = await Ticket.findById(req.params.id);
  if (!ticket) return res.redirect('/tickets');
  if (String(ticket.user) !== String(req.session.user._id)) return res.redirect('/tickets');

  const show = await Show.findById(ticket.show);
  if (!show) return res.redirect('/tickets');

  // Parse requested seats from input (comma separated)
  const requested = req.body.seats ? req.body.seats.split(',').map(s => s.trim()).filter(Boolean) : [];
  const current = ticket.seatNumber ? ticket.seatNumber.split(',').map(s => s.trim()).filter(Boolean) : [];

  // Check if requested seats are already booked by others
  const othersBooked = show.bookedSeats.filter(s => !current.includes(s));
  const conflict = requested.find(s => othersBooked.includes(s));
  if (conflict) {
    // Simple handling: redirect back (could show a message)
    return res.redirect('/tickets');
  }

  // Update show's bookedSeats: remove current seats and add requested
  show.bookedSeats = show.bookedSeats.filter(s => !current.includes(s));
  show.bookedSeats.push(...requested);
  // Ensure uniqueness
  show.bookedSeats = Array.from(new Set(show.bookedSeats));
  await show.save();

  ticket.seatNumber = requested.join(',');
  await ticket.save();

  res.redirect('/tickets');
};

const deleteTicket = async (req, res) => {
  const ticket = await Ticket.findById(req.params.id);
  if (!ticket) return res.redirect('/tickets');
  if (String(ticket.user) !== String(req.session.user._id)) return res.redirect('/tickets');

  const show = await Show.findById(ticket.show);
  if (show) {
    const seats = ticket.seatNumber ? ticket.seatNumber.split(',').map(s => s.trim()).filter(Boolean) : [];
    show.bookedSeats = show.bookedSeats.filter(s => !seats.includes(s));
    await show.save();
  }

  await Ticket.findByIdAndDelete(req.params.id);
  res.redirect('/tickets');
};

const editMovie = async (req, res) => {
  const movie = await Movie.findById(req.params.id);
  if (!movie) return res.redirect('/movies');
  res.render('pages/movie-edit', { movie });
};

const updateMovie = async (req, res) => {
  await Movie.findByIdAndUpdate(req.params.id, req.body);
  res.redirect('/movies');
};

const deleteMovie = async (req, res) => {
  await Movie.findByIdAndDelete(req.params.id);
  res.redirect('/movies');
};

// THEATER: edit / update / delete
const editTheater = async (req, res) => {
  const theater = await Theater.findById(req.params.id);
  if (!theater) return res.redirect('/theaters');
  res.render('pages/theater-edit', { theater });
};

const updateTheater = async (req, res) => {
  await Theater.findByIdAndUpdate(req.params.id, req.body);
  res.redirect('/theaters');
};

const deleteTheater = async (req, res) => {
  await Theater.findByIdAndDelete(req.params.id);
  res.redirect('/theaters');
};

// SHOW: edit / update / delete
const editShow = async (req, res) => {
  const show = await Show.findById(req.params.id);
  if (!show) return res.redirect('/shows');
  const movies = await Movie.find();
  const screens = await Screen.find().populate('theater');
  res.render('pages/show-edit', { show, movies, screens });
};

const updateShow = async (req, res) => {
  await Show.findByIdAndUpdate(req.params.id, req.body);
  res.redirect('/shows');
};

const deleteShow = async (req, res) => {
  await Show.findByIdAndDelete(req.params.id);
  res.redirect('/shows');
};

module.exports = {
  dashboard,
  movies,
  addMovie,
  theaters,
  addTheater,
  seatPage,
  bookSeats,
  tickets,
  ticketPage,
  shows,
  addShow,
  addScreen,
  editMovie,
  updateMovie,
  deleteMovie,
  editTheater,
  updateTheater,
  deleteTheater,
  editShow,
  updateShow,
  deleteShow,
  editTicket,
  updateTicket,
  deleteTicket,
  userDashboard
};
