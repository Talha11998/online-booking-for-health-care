# 🗓️ Online Booking & Healthcare Management System

A web-based application to manage appointments, bookings, and schedules.  
Supports features like user registration, viewing available slots, booking/canceling appointments,loyalty program for the users and many other advanced features.

## 🚀 Features
- User authentication (signup/login)
- View available services and time slots
- Book or cancel appointments
- Doctor/staff availability management
- Reminding users via email about their bookings
- Loyalty program for the users 

## 🛠 Tech Stack
- **Frontend:** HTML, CSS, JavaScript 
- **Backend:** Node.js + Express.js
- **Database:** MySQL (via Sequelize ORM)
- **Integrations:** Nodemailer cron

## 📂 Project Structure
project-root/
│── backend/ # Express server, routes, controllers, models
│── frontend/ # HTML/CSS/JS 
│── config/ # Database configs
│── .env.example 
│── package.json
│── README.md


## ⚙️ Setup Instructions

### 1. Clone the repository
```bash
git clone https://github.com/Talha11998/online-booking-for-health-care.git
cd online-booking-for-health-care

2. Install dependencies
npm install

3. Run the project:
npm start

4.API End Points:
Method              Endpoint                   Description

GET                 /admin                     displays adminpage
POST                /staff/update-hours        edit working hours
POST                /report                    fetches report
GET                 /book                      get book page
GET                 /availability              view available slots
POST                /bookSlot                  book slot
POST                /cancelSlot                request cancel slot
POST                /cancelbookedSlot          cancel slot
GET                 /loginpage                 fetch logipage
GET                 /signuppage                fetch signuppage
POST                /signingup                 get details for signup
POST                /logindetails              login details
GET                 /logout                    logout
GET                 /loyaltyprogram            loyalty
POST                /loyalty                   users points for loyalty

License This project is licensed under the MIT License.

