const User = require('../models/User');
const jwt = require('jsonwebtoken');
const bcrypt = require('bcrypt');

const generateToken = (id, role) => {
    return jwt.sign({ id, role }, process.env.JWT_SECRET, { expiresIn: '30d' });
};

// Admin Login (Fixed Credentials)
const adminLogin = async (req, res) => {
    const { email, password } = req.body;

    if (email === 'admin123@gmail.com' && password === 'qwerty@07') {
        // Find or create admin user in DB for relation purposes
        let admin = await User.findOne({ email: 'admin123@gmail.com' });
        if (!admin) {
            const salt = await bcrypt.genSalt(10);
            const hashedPassword = await bcrypt.hash(password, salt);
            admin = await User.create({
                name: 'System Admin',
                email,
                password: hashedPassword,
                role: 'admin',
                profileCompleted: true
            });
        }
        res.json({
            _id: admin._id,
            name: admin.name,
            email: admin.email,
            role: admin.role,
            token: generateToken(admin._id, admin.role),
        });
    } else {
        res.status(401).json({ message: 'Invalid admin credentials' });
    }
};

// Student Login (Roll Number or Email)
const studentLogin = async (req, res) => {
    const { identifier, password } = req.body; // identifier can be rollNumber or email
    // Always lowercase email identifiers to prevent case-sensitive duplicates.
    const normalizedIdentifier = identifier && identifier.includes('@') ? identifier.toLowerCase() : identifier;

    try {
        // Try to find user by email or rollNumber
        let user = await User.findOne({ 
            $or: [{ email: normalizedIdentifier }, { rollNumber: normalizedIdentifier }]
        }).populate('roomAllocated');

        if (user) {
            // User exists, check password
            const isMatch = await bcrypt.compare(password, user.password);
            if (!isMatch) {
                return res.status(401).json({ message: 'Invalid credentials' });
            }
        } else {
            // First time login - ONLY ALLOW IF IT'S AN EMAIL
            if (!normalizedIdentifier.includes('@')) {
                return res.status(401).json({ message: 'First-time users must login with an Email. Roll Number login is only available after profile setup.' });
            }

            const salt = await bcrypt.genSalt(10);
            const hashedPassword = await bcrypt.hash(password, salt);
            
            user = await User.create({
                name: 'New Student',
                email: normalizedIdentifier, // Use normalized email
                password: hashedPassword,
                role: 'student'
                // rollNumber is left undefined so sparse unique index works
            });
        }

        res.json({
            _id: user._id,
            name: user.name,
            email: user.email,
            rollNumber: user.rollNumber,
            role: user.role,
            branch: user.branch,
            section: user.section,
            profileCompleted: user.profileCompleted,
            roomAllocated: user.roomAllocated,
            token: generateToken(user._id, user.role),
        });

    } catch (error) {
        res.status(500).json({ message: 'Server error', error: error.message });
    }
};

module.exports = {
    adminLogin,
    studentLogin
};
