const User = require('../../models/userModel/user');
const bcrypt = require('bcryptjs');

const loginPage = (req, res) => {
  res.render('pages/login');
};

const adminLoginPage = (req, res) => {
  res.render('pages/admin-login');
};

const registerPage = (req, res) => {
  res.render('pages/register');
};

const register = async (req, res) => {
  const hashed = await bcrypt.hash(req.body.password, 10);
  // First registered user becomes admin by default
  const existing = await User.countDocuments();
  const role = existing === 0 ? 'admin' : 'user';

  await User.create({
    name: req.body.name,
    email: req.body.email,
    password: hashed,
    role
  });
  req.flash('success', 'Registration successful. You may log in.');
  res.redirect('/login');
};

const login = async (req, res) => {
  const user = await User.findOne({ email: req.body.email });
  if (!user) {
    req.flash('danger', 'Invalid credentials');
    return res.redirect('/login');
  }

  const isMatch = await bcrypt.compare(req.body.password, user.password);
  if (!isMatch) {
    req.flash('danger', 'Invalid credentials');
    return res.redirect('/login');
  }

  // Prevent admin logging in via user login page
  if (user.role === 'admin') {
    req.flash('warning', 'Please use the admin login page');
    return res.redirect('/admin/login');
  }

  // store a plain user object in session to ensure role is available
  req.session.user = { _id: user._id, name: user.name, email: user.email, role: user.role };
  req.flash('success', 'Logged in successfully');
  res.redirect('/user/dashboard');
};

const adminLogin = async (req, res) => {
  const user = await User.findOne({ email: req.body.email });
  if (!user) {
    req.flash('danger', 'Invalid credentials');
    return res.redirect('/admin/login');
  }

  const isMatch = await bcrypt.compare(req.body.password, user.password);
  if (!isMatch) {
    req.flash('danger', 'Invalid credentials');
    return res.redirect('/admin/login');
  }

  // Only allow admin role here
  if (user.role !== 'admin') {
    req.flash('warning', 'You are not an admin');
    return res.redirect('/login');
  }

  // store a plain user object in session to ensure role is available
  req.session.user = { _id: user._id, name: user.name, email: user.email, role: user.role };
  req.flash('success', 'Admin login successful');
  res.redirect('/dashboard');
};

const logout = (req, res) => {
  req.session.destroy();
  res.redirect('/login');
};

const auth = (req, res) => {
  if (req.session.user) {
    if (req.session.user.role === 'admin') return res.redirect('/dashboard');
    return res.redirect('/user/dashboard');
  }
  res.redirect('/login');
};

const profile = (req, res) => {
  res.render('pages/profile', { user: req.session.user });
};

// Admin user management
const adminUsers = async (req, res) => {
  const users = await User.find();
  res.render('pages/admin-users', { users });
};

const promoteUser = async (req, res) => {
  const userId = req.params.id;
  const user = await User.findById(userId);
  if (!user) {
    req.flash('danger', 'User not found');
    return res.redirect('/admin/users');
  }
  user.role = 'admin';
  await user.save();
  req.flash('success', 'User promoted to admin');
  res.redirect('/admin/users');
};

const demoteUser = async (req, res) => {
  const userId = req.params.id;
  const target = await User.findById(userId);
  if (!target) {
    req.flash('danger', 'User not found');
    return res.redirect('/admin/users');
  }

  // Prevent demoting self
  if (String(req.session.user._id) === String(target._id)) {
    req.flash('danger', 'You cannot demote yourself');
    return res.redirect('/admin/users');
  }

  // Ensure at least one admin remains
  const adminCount = await User.countDocuments({ role: 'admin' });
  if (adminCount <= 1 && target.role === 'admin') {
    req.flash('danger', 'Cannot demote the last admin');
    return res.redirect('/admin/users');
  }

  target.role = 'user';
  await target.save();
  req.flash('success', 'User demoted to user');
  res.redirect('/admin/users');
};

// Admin create user (render form handled via modal on /admin/users)
const createUser = async (req, res) => {
  const { name, email, password, role } = req.body;

  if (!name || !email || !password) {
    req.flash('danger', 'Name, email and password are required');
    return res.redirect('/admin/users');
  }

  const existing = await User.findOne({ email });
  if (existing) {
    req.flash('danger', 'A user with that email already exists');
    return res.redirect('/admin/users');
  }

  const hashed = await bcrypt.hash(password, 10);
  await User.create({ name, email, password: hashed, role: role === 'admin' ? 'admin' : 'user' });
  req.flash('success', 'User created');
  res.redirect('/admin/users');
};

// Admin edit user page
const editUserPage = async (req, res) => {
  const id = req.params.id;
  const u = await User.findById(id);
  if (!u) {
    req.flash('danger', 'User not found');
    return res.redirect('/admin/users');
  }
  res.render('pages/admin-user-edit', { user: u });
};

const updateUser = async (req, res) => {
  const id = req.params.id;
  const { name, email, password, role } = req.body;
  const u = await User.findById(id);
  if (!u) {
    req.flash('danger', 'User not found');
    return res.redirect('/admin/users');
  }

  // prevent demoting last admin via update
  if (u.role === 'admin' && role === 'user') {
    const adminCount = await User.countDocuments({ role: 'admin' });
    if (adminCount <= 1) {
      req.flash('danger', 'Cannot remove admin role from the last admin');
      return res.redirect('/admin/users');
    }
  }

  u.name = name || u.name;
  u.email = email || u.email;
  u.role = role === 'admin' ? 'admin' : 'user';
  if (password) {
    u.password = await bcrypt.hash(password, 10);
  }
  await u.save();
  req.flash('success', 'User updated');
  res.redirect('/admin/users');
};

const deleteUser = async (req, res) => {
  const id = req.params.id;
  const target = await User.findById(id);
  if (!target) {
    req.flash('danger', 'User not found');
    return res.redirect('/admin/users');
  }

  // Prevent deleting self
  if (String(req.session.user._id) === String(target._id)) {
    req.flash('danger', 'You cannot delete yourself');
    return res.redirect('/admin/users');
  }

  // Prevent deleting last admin
  if (target.role === 'admin') {
    const adminCount = await User.countDocuments({ role: 'admin' });
    if (adminCount <= 1) {
      req.flash('danger', 'Cannot delete the last admin');
      return res.redirect('/admin/users');
    }
  }

  await User.findByIdAndDelete(id);
  req.flash('success', 'User deleted');
  res.redirect('/admin/users');
};

module.exports = { loginPage, adminLoginPage, adminLogin, registerPage, register, login, logout, auth, profile, adminUsers, createUser, editUserPage, updateUser, promoteUser, demoteUser, deleteUser };

