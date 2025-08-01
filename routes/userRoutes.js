const express = require('express');

const { registerUser, getAllUser, deleteUser, getUser, updateUser, loginUser } = require('../contollers/userController');
const router = express.Router();

router.post('/register', registerUser);
router.get('/login', loginUser);
router.get('/users', getAllUser);
router.delete('/:id', deleteUser);
router.get('/:id', getUser);
router.put('/:id', updateUser);

module.exports = router;