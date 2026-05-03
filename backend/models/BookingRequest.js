const mongoose = require('mongoose');

const bookingRequestSchema = new mongoose.Schema({
    studentId: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
    requestedRoomId: { type: mongoose.Schema.Types.ObjectId, ref: 'Room', required: true },
    reason: { type: String },
    status: { type: String, enum: ['pending', 'approved', 'declined', 'suggested'], default: 'pending' },
    adminMessage: { type: String },
    resolvedAt: { type: Date }
}, { timestamps: true });

module.exports = mongoose.model('BookingRequest', bookingRequestSchema);
