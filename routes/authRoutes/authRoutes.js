const express = require('express');
const router = express.Router();
const auth = require('../../controllers/authController/authController');

router.get('/login', auth.loginPage);
router.post('/login', auth.login);

// admin login separate page
router.get('/admin/login', auth.adminLoginPage);
router.post('/admin/login', auth.adminLogin);

// legacy /admin-login path (compatibility) — redirect to /admin/login
router.get('/admin-login', (req, res) => res.redirect('/admin/login'));
router.post('/admin-login', (req, res) => res.redirect(307, '/admin/login'));

router.get('/register', auth.registerPage);
router.post('/register', auth.register);
router.get('/logout', auth.logout);
router.get('/profile', auth.profile);
router.get('/', auth.auth);

module.exports = router;
