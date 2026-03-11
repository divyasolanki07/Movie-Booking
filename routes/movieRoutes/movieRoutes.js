const express = require('express');
const router = express.Router();
const { dashboard, movies, addMovie, theaters, addTheater, seatPage, bookSeats, ticketPage, tickets, shows, addShow, addScreen, editMovie, updateMovie, deleteMovie, editTheater, updateTheater, deleteTheater, editShow, updateShow, deleteShow, editTicket, updateTicket, deleteTicket, userDashboard } = require('../../controllers/movieController/movieController');
const auth = require('../../middleware/authMiddleware');
const admin = require('../../middleware/adminMiddleware');
const userOnly = require('../../middleware/userMiddleware');

router.get('/dashboard', auth, admin, dashboard);

router.get('/movies', auth, movies);
router.post('/movies/add', auth, admin, addMovie);
router.get('/movies/edit/:id', auth, admin, editMovie);
router.post('/movies/update/:id', auth, admin, updateMovie);
router.post('/movies/delete/:id', auth, admin, deleteMovie);

router.get('/theaters', auth, theaters);
router.post('/theaters/add', auth, admin, addTheater);
router.get('/theaters/edit/:id', auth, admin, editTheater);
router.post('/theaters/update/:id', auth, admin, updateTheater);
router.post('/theaters/delete/:id', auth, admin, deleteTheater);
router.post('/screens/add', auth, admin, addScreen);

router.get('/seat/:id', auth, seatPage);

router.post('/seat/:id', auth, bookSeats);

router.get('/shows', auth, shows);
router.post('/shows/add', auth, admin, addShow);
router.get('/shows/edit/:id', auth, admin, editShow);
router.post('/shows/update/:id', auth, admin, updateShow);
router.post('/shows/delete/:id', auth, admin, deleteShow);

router.get('/tickets', auth, ticketPage);
router.get('/tickets/edit/:id', auth, editTicket);

// user dashboard (only for normal users)
router.get('/user/dashboard', auth, userOnly, userDashboard);

router.post('/tickets/update/:id', auth, updateTicket);
router.post('/tickets/delete/:id', auth, deleteTicket);
router.get('/tickets/:id', auth, tickets);


module.exports = router;
