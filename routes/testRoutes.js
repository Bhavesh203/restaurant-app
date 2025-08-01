const express = require('express');
const { testUserController } = require('../contollers/testController');
const router = express.Router();

router.get('/', testUserController);

module.exports = router;