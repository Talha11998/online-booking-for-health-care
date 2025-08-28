const express=require('express');
const path=require('path');

const loginpage=(req,res)=>{
    res.sendFile(path.join(__dirname,'../','views','login.html'));
}

const signuppage=(req,res)=>{
    res.sendFile(path.join(__dirname,'../','views','signup.html'));
}

module.exports={
    loginpage,
    signuppage
}