const mongoose = require('mongoose');

const userSchema = new mongoose.Schema({
    name: { type: String, required: true },
    email: { type: String, required: true, unique: true },
    password: { type: String, required: true },
    role: { type: String, enum: ['student', 'admin'], default: 'student' },
    rollNumber: { type: String, unique: true, sparse: true }, // For student initial login
    branch: { type: String },
    section: { type: String },
    collegeCode: { type: String },
    admissionYear: { type: String },
    roomAllocated: { type: mongoose.Schema.Types.ObjectId, ref: 'Room' },
    stayUntil: { type: Date },
    profileCompleted: { type: Boolean, default: false }
}, { timestamps: true });

module.exports = mongoose.model('User', userSchema);
