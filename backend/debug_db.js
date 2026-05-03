const mongoose = require('mongoose');
const User = require('./models/User');
const BookingRequest = require('./models/BookingRequest');

mongoose.connect('mongodb://localhost:27017/hostel-allocation')
    .then(async () => {
        console.log("Connected to DB");
        
        const users = await User.find({ rollNumber: '160124737202' });
        console.log("Users with roll number 160124737202:", users.length);
        users.forEach(u => console.log(`- ID: ${u._id}, Name: ${u.name}, Email: ${u.email}`));
        
        const requests = await BookingRequest.find();
        console.log("\nAll Booking Requests:", requests.length);
        requests.forEach(r => console.log(`- ID: ${r._id}, StudentId: ${r.studentId}, Status: ${r.status}`));
        
        process.exit();
    })
    .catch(err => {
        console.error(err);
        process.exit(1);
    });
