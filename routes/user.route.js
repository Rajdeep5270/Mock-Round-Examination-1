const express = require('express');
const { addUserPage, dashboardPage, addUser, allUserViewPage, deleteUser, editUserPage, updateUser } = require('../controller/user.controller');

const upload = require('../middleware/multer.middleware');
const userRoute = express.Router();

// rendering dashboardPage
userRoute.get('/', dashboardPage);

// rendering add user form page and add user logic 
userRoute.get('/addUserPage', addUserPage);
userRoute.post('/addUser', upload.single('image'), addUser);

// view all user page rendering 
userRoute.get('/viewAllUserPage', allUserViewPage);

// delete user logic 
userRoute.get('/deleteUser/:userId', deleteUser);

// edit user page rendering and data send to edit page 
userRoute.get('/editUserPage/:userId', editUserPage);

userRoute.post('/updateUser/:userId', upload.single('image'), updateUser);

module.exports = userRoute;