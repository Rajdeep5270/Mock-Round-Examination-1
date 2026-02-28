const User = require('../model/user.model');

const fs = require('fs');
const moment = require('moment')

// dashboardPage rendering 
module.exports.dashboardPage = async (req, res) => {
    try {
        const allUser = await User.find();

        return res.render('dashboardPage', { allUser });
    } catch (err) {
        console.log("Something went wrong...");
        console.log("Error : ", err);
    }
}

// add user page rendering 
module.exports.addUserPage = (req, res) => {
    try {
        return res.render('users/addUserPage');
    } catch (err) {
        console.log("Something went wrong...");
        console.log("Error : ", err);
    }
}

// add user logic 
module.exports.addUser = async (req, res) => {
    try {
        console.log(req.file);

        req.body.created_at = moment().format('MMMM Do YYYY');
        req.body.updated_at = moment().format('MMMM Do YYYY');

        req.body.image = req.file.path;

        const newUser = await User.create(req.body);

        if (!newUser) {
            console.log("User insertion failed...");
            return res.redirect('/');
        }

        console.log("User inserted successfully...");
        return res.redirect('/addUserPage');
    } catch (err) {
        console.log("Something went wrong...");
        console.log("Error : ", err);
    }
}

// all user view page rendering and sending all user data 
module.exports.allUserViewPage = async (req, res) => {
    try {
        const allUser = await User.find();

        return res.render('users/allUserViewPage', { allUser });
    } catch (err) {
        console.log("Something went wrong...");
        console.log("Error : ", err);
    }
}

// all user view page rendering and sending all user data 
module.exports.deleteUser = async (req, res) => {
    try {
        const deletedUser = await User.findByIdAndDelete(req.params.userId);

        fs.unlink(deletedUser.image, () => { })

        if (!deletedUser) {
            console.log("User deletion failed...");
            return res.redirect('/viewAllUserPage');
        }

        console.log("User deleted successfully...");
        return res.redirect('/viewAllUserPage');
    } catch (err) {
        console.log("Something went wrong...");
        console.log("Error : ", err);
    }
}

// user edit page rendering 
module.exports.editUserPage = async (req, res) => {
    try {
        const editUser = await User.findById(req.params.userId);

        if (!editUser) {
            console.log("User not found...");
            return res.redirect('/viewAllUserPage');
        }

        console.log("User found...");
        return res.render('users/editUserPage', { editUser });
    } catch (err) {
        console.log("Something went wrong...");
        console.log("Error : ", err);
    }
}

// update user logic 
module.exports.updateUser = async (req, res) => {
    try {
        if (req.file) {
            req.body.image = req.file.path;
        }

        req.body.updated_at = moment().format('MMMM Do YYYY');

        const updatedUser = await User.findByIdAndUpdate(req.params.userId, req.body);

        if (req.file) {
            fs.unlink(updatedUser.image, () => { });
        }

        if (!updatedUser) {
            console.log("User updation failer...");
            return res.redirect('/viewAllUserPage');
        }

        console.log("User updated successfully...");
        return res.redirect('/viewAllUserPage');
    } catch (err) {
        console.log("Something went wrong...");
        console.log("Error : ", err);
    }
}