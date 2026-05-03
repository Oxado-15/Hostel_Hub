const mongoose = require('mongoose');
const User = require('./models/User');
const BookingRequest = require('./models/BookingRequest');

mongoose.connect('mongodb://localhost:27017/hostel-allocation')
    .then(async () => {
        console.log("Connected to DB");
        
        // Find all users with a roll number
        const users = await User.find({ rollNumber: { $ne: '', $exists: true } });
        const rollMap = {};
        
        for (const user of users) {
            if (rollMap[user.rollNumber]) {
                console.log(`Duplicate found for Roll: ${user.rollNumber}`);
                const keep = rollMap[user.rollNumber];
                const remove = user;
                
                console.log(`- Keeping: ${keep.name} (${keep.email})`);
                console.log(`- Removing: ${remove.name} (${remove.email})`);
                
                // Move requests from removed user to kept user
                const moved = await BookingRequest.updateMany(
                    { studentId: remove._id },
                    { studentId: keep._id }
                );
                console.log(`  Moved ${moved.modifiedCount} requests.`);
                
                await User.findByIdAndDelete(remove._id);
                console.log(`  Deleted duplicate user.`);
            } else {
                rollMap[user.rollNumber] = user;
            }
        }
        
        console.log("Cleanup complete.");
        process.exit();
    })
    .catch(err => {
        console.error(err);
        process.exit(1);
    });
