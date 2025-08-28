const express=require('express');
const app=express();
const bodyParser=require('body-parser');
const userRoutes=require('./routes/userRoutes');
const loginsignuppageRoutes=require('./routes/loginsignup');
const router = express.Router();
const sequelize=require('./util/database');
var cors = require('cors');
const path=require('path');
const bookRoute=require('./routes/bookRoute');
const User=require('./models/user');
const Staff=require('./models/staff');
const Appointment=require('./models/appointment');
const adminRoutes=require('./routes/adminRoutes');

app.use(express.json());
app.use(express.static(path.join(__dirname, "public")));
app.use(bodyParser.urlencoded({extended:true}));
app.use(bodyParser.json());
app.use('/user',userRoutes);
app.use(loginsignuppageRoutes);
app.use(bookRoute);
app.use(adminRoutes);


app.set('views', __dirname + '/views');

User.hasMany(Appointment, { foreignKey: "user_id" });
Appointment.belongsTo(User, { foreignKey: "user_id" });


sequelize
  .sync()  
  .then(() => {
    console.log('Database synced successfully');
    app.listen(3000, () => {
      console.log('Server is running on port 3000');
    });
  })
  .catch((err) => {
    console.error('Unable to connect to the database:', err);
  });