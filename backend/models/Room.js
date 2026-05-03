const mongoose = require('mongoose');

const roomSchema = new mongoose.Schema({
    blockName: { type: String, enum: ['Junior Block', 'Senior Block'], required: true },
    floorNumber: { type: Number, required: true },
    roomNumber: { type: String, required: true },
    capacity: { type: Number, required: true },
    occupiedSeats: { type: Number, default: 0 },
    vacantSeats: { type: Number, required: true },
    status: { type: String, enum: ['available', 'almost full', 'full'], default: 'available' },
    listOfStudents: [{ type: mongoose.Schema.Types.ObjectId, ref: 'User' }]
}, { timestamps: true });

// Pre-save hook to calculate vacantSeats and status dynamically
roomSchema.pre('save', function(next) {
    this.vacantSeats = this.capacity - this.occupiedSeats;
    
    if (this.vacantSeats === 0) {
        this.status = 'full';
    } else if (this.vacantSeats <= (this.capacity / 2)) {
        this.status = 'almost full';
    } else {
        this.status = 'available';
    }
    next();
});

module.exports = mongoose.model('Room', roomSchema);
