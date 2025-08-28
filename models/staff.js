const { DataTypes } = require('sequelize'); 
const sequelize = require('../util/database'); 


const Staff = sequelize.define('staff',{
    staff_id:{
        type: DataTypes.INTEGER,
        allowNull:false,
        autoIncrement:true,
        primaryKey:true
    },
    name:{
        type: DataTypes.STRING,
    },
    start_time:{
        type:  DataTypes.STRING, // Sequelize supports JSON type
        allowNull: true
    },
    end_time:{
        type: DataTypes.STRING, // Sequelize supports JSON type
        allowNull: true
    },
},
    {
  timestamps: false   // 🚀 this removes createdAt and updatedAt  
    },
)

module.exports=Staff;