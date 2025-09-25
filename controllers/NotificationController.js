const {io} = require('../config/appConfig');
const {getDriverSocket} = require('../services/driverService');

const notifyDrivers = async(req, res) => {
    
    try {
        const {rideId, rideInfo, driverIds} = req.body;

        const notificationData = {
            rideId,
            rideInfo,
            timeStamp: new Date().toISOString()
        }
    
        const notifiedDrivers = [];
        const failedDrivers = [];
        console.log(driverIds);
        for(const driverId of driverIds) {
           const socketId =  await getDriverSocket(driverId);
           console.log("driver socket", socketId);
           if(socketId && io.sockets.sockets.has(socketId)) {
                console.log(notificationData);
                io.to(socketId).emit('new-ride-notification', notificationData);
                notifiedDrivers.push(driverId);
           }else{
                failedDrivers.push(driverId);
           }
        }
    
        const result = {notifiedDrivers, failedDrivers, totalNotified: notifiedDrivers.length};
        res.status(200).send({data: {rideId, ...result}, success: true, error: null, message: "Successfully notified drivers"});
    }catch(error){
        res.status(500).send({data: null, success: false, error: error.message, message: "Failed to notify drivers"});

    }
    
}

module.exports = {notifyDrivers}