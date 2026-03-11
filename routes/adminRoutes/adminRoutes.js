const express = require('express');
const router = express.Router();
const admin = require('../../middleware/adminMiddleware');
const authController = require('../../controllers/authController/authController');

router.get('/', (req, res) => {
  // redirect unauthenticated to admin login
  if (!req.session.user) return res.redirect('/admin/login');
  if (req.session.user.role !== 'admin') return res.redirect('/user/dashboard');
  res.redirect('/dashboard');
});

router.get('/users', admin, authController.adminUsers);
router.post('/users/add', admin, authController.createUser);
router.get('/users/edit/:id', admin, authController.editUserPage);
router.post('/users/update/:id', admin, authController.updateUser);
router.post('/users/promote/:id', admin, authController.promoteUser);
router.post('/users/demote/:id', admin, authController.demoteUser);
router.post('/users/delete/:id', admin, authController.deleteUser);

module.exports = router;