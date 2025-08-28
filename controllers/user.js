const User=require('../models/user');
const bcrypt = require('bcrypt')
const jwt = require('jsonwebtoken');
const express=require('express');
const path=require('path');
const Appointment = require('../models/appointment');


function isstringinvalid(string){
    if(string == undefined || string.length ===0){
        return true
    }
    else{
        return false
    }
}

const signup=async (req,res)=>{
    try{
    const { name, email, password } = req.body;
    console.log("req.body",req.body);
    if(isstringinvalid(name) || isstringinvalid(email) || isstringinvalid(password)){
        return res.status(400).json({err: "Bad parameters. Something is missing"})
    }
    const saltrounds = 10;
        const hash = await bcrypt.hash(password, saltrounds);
        console.log("hash",hash);

        await User.create({ name, email, password: hash });
        
        res.status(201).json({message: 'Successfully Created new User'});

}catch(err) {
    console.error("Signup error:", err);
    res.status(500).json({ message: "Internal Server Error", error: err.message });
}
}

const generateAccessToken = (user_id, name) => {
    return jwt.sign({ userId : user_id, name: name } ,'secretkey');
}

const login = async (req,res)=>{
try{
    console.log("req.body",req.body);
const { email, password } = req.body;
if(isstringinvalid(email) || isstringinvalid(password)){
        return res.status(400).json({message: 'EMail id or password is missing ', success: false})
    }
    const user  = await User.findAll({ where : {email:email} })    
        if(user.length > 0){
           bcrypt.compare(password, user[0].password, (err, result) => {
           if(err){
            throw new Error('Something went wrong')
           }
            if(result === true){
                return res.status(200).json({success: true, message: "User logged in successfully", token: generateAccessToken(user[0].user_id, user[0].name)})
                
            }
            else{
            return res.status(400).json({success: false, message: 'Password is incorrect'})
           }
        })
        } else {
            return res.status(404).json({success: false, message: 'User Doesnot exist'})
        }
    }catch(err){
        res.status(500).json({message: err.message, success: false})
    }
}

const logout = (req,res)=>{
    res.sendFile(path.join(__dirname,"../","views","login.html"));
}

const loyaltyprogram=(req,res)=>{
    res.sendFile(path.join(__dirname,'../','views','loyaltyprogram.html'));
}

const loyalty=async (req,res)=>{
    const user_id=req.user.user_id;
    console.log("req.user.user_id",req.user.user_id,req.user.userId);
    console.log("user_id",user_id);
    let arr=[];
    let count=await Appointment.count({where:{user_id:user_id}});
    arr.push(count);
    arr.push(count*50);
    res.json({arr});
}

module.exports = {
    signup,
    login,
    generateAccessToken,
    logout,
    loyaltyprogram,
    loyalty
}