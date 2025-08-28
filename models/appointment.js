const sequelize=require('../util/database');
const { DataTypes } = require('sequelize'); 

const Appointment = sequelize.define('appointment',{
    appointment_id:{
        type:DataTypes.INTEGER,
        autoIncrement:true,
        primaryKey:true
    },
   date: {
    type: DataTypes.DATEONLY, 
    allowNull: false
   },
   time: {
    type: DataTypes.STRING, 
    allowNull: false,
   },
   status: {
    type: DataTypes.STRING,
  },
});

module.exports = Appointment;
