const express = require('express');
const {notifyDrivers} = require('../controllers/NotificationController');

const router = express.Router();

router.post('/notify-drivers', notifyDrivers);
// router.post('/remove-ride-notiification', removeRideNotification);

module.exports = router;