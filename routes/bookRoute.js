const express=require('express')
const router=express.Router();
const userauthentication = require('../middleware/auth')

const bookcontroller = require('../controllers/bookcontroller');
router.get('/book',bookcontroller.book);
router.get('/availability',bookcontroller.availableslots);
router.post('/bookSlot',userauthentication.authenticate,bookcontroller.booking);
router.post('/cancelSlot',userauthentication.authenticate,bookcontroller.cancelSlot);
router.post('/cancelbookedSlot',userauthentication.authenticate,bookcontroller.cancelbookedSlot);

module.exports=router;