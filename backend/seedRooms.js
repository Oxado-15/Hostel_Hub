require('dotenv').config();
const mongoose = require('mongoose');
const Room = require('./models/Room');

const seedRooms = async () => {
    try {
        await mongoose.connect(process.env.MONGODB_URI);
        console.log('Connected to MongoDB for seeding');

        // Clear existing rooms
        await Room.deleteMany({});
        console.log('Cleared existing rooms');

        const rooms = [];
        const blocks = [
            { name: 'Junior Block', capacity: 6, prefix: 'J' },
            { name: 'Senior Block', capacity: 4, prefix: 'S' }
        ];

        for (const block of blocks) {
            for (let floor = 1; floor <= 4; floor++) {
                for (let i = 1; i <= 10; i++) {
                    const roomNumber = `${block.prefix}-${floor}${i.toString().padStart(2, '0')}`;
                    rooms.push({
                        blockName: block.name,
                        floorNumber: floor,
                        roomNumber: roomNumber,
                        capacity: block.capacity,
                        occupiedSeats: 0,
                        vacantSeats: block.capacity,
                        status: 'available',
                        listOfStudents: []
                    });
                }
            }
        }

        await Room.insertMany(rooms);
        console.log('Successfully seeded 80 rooms');
        process.exit();
    } catch (error) {
        console.error('Error seeding rooms:', error);
        process.exit(1);
    }
};

seedRooms();
