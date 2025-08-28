const express=require('express');
const path=require('path');
const Staff=require('../models/staff');
const Appointment = require('../models/appointment');
const sequelize = require("../util/database");
const { fn, col, Op} = require('sequelize');

const adminpage=(req,res)=>{
    res.sendFile(path.join(__dirname,'../','views','admin.html'));
}

const updatestaffhours=async (req,res)=>{
    console.log("req.body",req.body);
    const staff_id=req.body.staff_id;
    const start_time=req.body.start_time;
    const end_time=req.body.end_time;
    let staff = await Staff.findOne({ where: { staff_id } });

    if (staff) {
      // Update existing record
      staff.start_time = start_time;
      staff.end_time = end_time;
      await staff.save();
    }
    res.json({ message: "Staff timings saved successfully", data: staff });

}

const report = async (req,res)=>{
let report=[];
const today = new Date().toISOString().slice(0, 10); // YYYY-MM-DD format
let dailyReport = await Appointment.count({
  where: {
    date: today
  }
});
report.push(dailyReport);

const startDate = "2025-08-01";
const endDate   = "2025-08-31";
const monthlyReport = await Appointment.count({
  where: {
    date: { [Op.between]: [startDate, endDate] }
  }
});

report.push(monthlyReport);

const startOfYear = "2025-01-01";
const endOfYear   = "2025-12-31";
const yearlyReport = await Appointment.count({
  where: { date: { [Op.between]: [startOfYear, endOfYear] } }
});
report.push(yearlyReport);
console.log("report",report);
res.json({report});
}

module.exports={adminpage,updatestaffhours,report};