const User = require('../models/User');
const bcrypt = require('bcrypt');

const updateProfile = async (req, res) => {
    try {
        const { name, email, rollNumber, branch, section, collegeCode, admissionYear, password } = req.body;
        
        const user = await User.findById(req.params.id);
        if (!user) {
            return res.status(404).json({ message: 'User not found' });
        }

        // Update fields
        if (name) user.name = name;
        if (email) user.email = email;
        if (rollNumber) user.rollNumber = rollNumber;
        if (branch) user.branch = branch;
        if (section) user.section = section;
        if (collegeCode) user.collegeCode = collegeCode;
        if (admissionYear) user.admissionYear = admissionYear;
        
        // If they provided a new password to truly secure their account
        if (password && password.trim() !== '') {
            const salt = await bcrypt.genSalt(10);
            user.password = await bcrypt.hash(password, salt);
        }

        user.profileCompleted = true;
        
        const updatedUser = await user.save();
        
        res.json({
            _id: updatedUser._id,
            name: updatedUser.name,
            email: updatedUser.email,
            rollNumber: updatedUser.rollNumber,
            role: updatedUser.role,
            profileCompleted: updatedUser.profileCompleted,
            branch: updatedUser.branch,
            section: updatedUser.section,
            collegeCode: updatedUser.collegeCode,
            admissionYear: updatedUser.admissionYear,
        });

    } catch (error) {
        if (error.code === 11000) {
            return res.status(400).json({ message: 'Email already exists' });
        }
        res.status(500).json({ message: 'Server Error', error: error.message });
    }
};

const getProfile = async (req, res) => {
    try {
        const user = await User.findById(req.params.id).select('-password').populate('roomAllocated');
        if (!user) {
            return res.status(404).json({ message: 'User not found' });
        }
        res.json(user);
    } catch (error) {
        res.status(500).json({ message: 'Server Error', error: error.message });
    }
};

module.exports = {
    updateProfile,
    getProfile
};
