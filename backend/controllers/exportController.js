const ExcelJS = require('exceljs');
const PDFDocument = require('pdfkit');
const Room = require('../models/Room');
const User = require('../models/User');
const BookingRequest = require('../models/BookingRequest');

const exportExcel = async (req, res) => {
    try {
        const workbook = new ExcelJS.Workbook();
        
        // --- Sheet 1: Rooms ---
        const roomSheet = workbook.addWorksheet('Rooms');
        roomSheet.columns = [
            { header: 'Block Name', key: 'blockName', width: 20 },
            { header: 'Floor', key: 'floorNumber', width: 10 },
            { header: 'Room Number', key: 'roomNumber', width: 15 },
            { header: 'Capacity', key: 'capacity', width: 10 },
            { header: 'Occupied', key: 'occupiedSeats', width: 10 },
            { header: 'Vacant', key: 'vacantSeats', width: 10 },
            { header: 'Status', key: 'status', width: 15 }
        ];

        const rooms = await Room.find().sort({ blockName: 1, roomNumber: 1 });
        rooms.forEach(room => roomSheet.addRow(room));

        // --- Sheet 2: Students ---
        const studentSheet = workbook.addWorksheet('Students');
        studentSheet.columns = [
            { header: 'Name', key: 'name', width: 25 },
            { header: 'Roll Number', key: 'rollNumber', width: 20 },
            { header: 'Email', key: 'email', width: 30 },
            { header: 'Branch', key: 'branch', width: 15 }
        ];

        const students = await User.find({ role: 'student' }).sort({ name: 1 });
        students.forEach(student => studentSheet.addRow(student));

        res.setHeader('Content-Type', 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet');
        res.setHeader('Content-Disposition', 'attachment; filename=Hostel_Report.xlsx');
        
        await workbook.xlsx.write(res);
        res.end();
    } catch (error) {
        res.status(500).json({ message: 'Error generating Excel', error: error.message });
    }
};

const exportPdf = async (req, res) => {
    try {
        const doc = new PDFDocument({ margin: 50 });
        
        res.setHeader('Content-Type', 'application/pdf');
        res.setHeader('Content-Disposition', 'attachment; filename=Hostel_Report.pdf');
        
        doc.pipe(res);
        
        doc.fontSize(20).text('Hostel Allocation Report', { align: 'center' });
        doc.moveDown(2);
        
        doc.fontSize(14).text('Rooms Summary');
        doc.moveDown(0.5);
        
        const rooms = await Room.find().sort({ blockName: 1, roomNumber: 1 });
        
        let totalCapacity = 0;
        let totalOccupied = 0;
        
        rooms.forEach(r => {
            totalCapacity += r.capacity;
            totalOccupied += r.occupiedSeats;
        });
        
        doc.fontSize(12)
           .text(`Total Rooms: ${rooms.length}`)
           .text(`Total Capacity: ${totalCapacity} students`)
           .text(`Total Occupied: ${totalOccupied} students`)
           .text(`Total Vacant: ${totalCapacity - totalOccupied} students`);
        
        doc.moveDown(2);
        doc.fontSize(14).text('Full Rooms List:');
        doc.moveDown(0.5);
        
        const fullRooms = rooms.filter(r => r.vacantSeats === 0);
        if (fullRooms.length === 0) {
            doc.fontSize(12).text('No rooms are currently full.');
        } else {
            fullRooms.forEach(r => {
                doc.fontSize(12).text(`- ${r.roomNumber} (${r.blockName})`);
            });
        }
        
        doc.end();
    } catch (error) {
        res.status(500).json({ message: 'Error generating PDF', error: error.message });
    }
};

module.exports = {
    exportExcel,
    exportPdf
};
