const express=require('express');
const path=require('path');
const Staff=require('../models/staff');
const Appointment = require('../models/appointment');

const book=(req,res)=>{
    res.sendFile(path.join(__dirname,'../','views','booking.html'));
}

const availableslots = async (req,res)=>{
  function generateTimeSlots(startTime, endTime, duration) {
  const slots = [];
  let current = new Date(`1970-01-01T${startTime}:00`);
  const end = new Date(`1970-01-01T${endTime}:00`);

  while (current < end) {
    const hours = current.getHours().toString().padStart(2, '0');
    const minutes = current.getMinutes().toString().padStart(2, '0');
    slots.push(`${hours}:${minutes}`);
    current.setMinutes(current.getMinutes() + duration);
  }
  return slots;
}
const  date  = req.query.selectedDate;
console.log("date",date,req.query);

  //const service = await Service.findByPk(service_id);

  const staffList = await Staff.findAll();
  let availableSlots = [];

  for (const staff of staffList) {
    // Generate all possible slots based on working hours
    const staffSlots = generateTimeSlots(staff.start_time, staff.end_time, 30);

    // Fetch booked appointments
    const booked = await Appointment.findAll({
      where: { date:date }
    });
    const bookedTimes = booked.map(a => a.time);

    // Filter out booked slots
    const freeSlots = staffSlots.filter(slot => !bookedTimes.includes(slot));

    availableSlots.push({ slots: freeSlots });
  }

  res.json(availableSlots);
};

const booking=async(req,res) =>{
  const userId=req.user.user_id;
  const slot=req.body.slot;
  const selectedDate=req.body.selectedDate;
  const status="booked";
  await Appointment.create({date:selectedDate,time:slot,status:status,user_id:userId});
}

const cancelSlot=async (req,res)=>{
  const userId=req.user.user_id;
  const bookedslots = await Appointment.findAll({where:{status:"booked",user_id:userId}});
  res.json(bookedslots);
}

const cancelbookedSlot=async(req,res)=>{
  const appointment_id=req.body.appointment_id;
  await Appointment.destroy({where:{appointment_id:appointment_id}});
}

module.exports = {book,availableslots,booking,cancelSlot,cancelbookedSlot};