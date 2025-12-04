//import the express
const express = require("express")

//import userController
const userController = require('./controller/userController')

//import bookController
const bookController = require('./controller/bookController')


const jwtMiddleware = require("./middleware/jwtMiddleware")

const multerConfig = require("./middleware/multerMiddleware")
const jwtAdminMiddleware = require("./middleware/jwtAdminMiddleware")


//create a instance
const route = new express.Router()

//register..
route.post('/register',userController.registerController)

//login..
route.post('/login',userController.loginController)

// path for google login
route.post('/google-login',userController.googleLoginController)

// Path for get home books...
route.get('/all-home-book',bookController.getHomeBookController)

// -------------------USER----------------------------------------

//  path for add book
route.post('/add-book',jwtMiddleware, multerConfig.array("uploadimages",3), bookController.addBookController)

// path for all Books

route.get('/all-book',jwtMiddleware,bookController.getAllBookController)

// path to view a  Books

route.get('/view-book/:id',bookController.getABookController)

// path for update user profile
route.put('/user-profile-update',jwtMiddleware,multerConfig.single("profile"),userController.editUserProfileController)

// path for get all userbooks
route.get('/user-books',jwtMiddleware,bookController.getAllUserBookController)

// path for get all user brought books
route.put('/user-brought-books',jwtMiddleware,bookController.getAllUserBroughtBookController)

// path for deleting the book 
route.delete('/delete-user-books/:id',bookController.deleteUserBookController)

// path for make a payment 
route.put('/make-payment',jwtMiddleware,bookController.makePaymentController)


// path for update admin profile
// ------------------------Admin profile-------------------------------
// path for admin- All books....
route.get('/admin-all-books',jwtAdminMiddleware,bookController.getAllBookAdminController)

// path for approve books....
route.put('/approve-books', jwtAdminMiddleware,bookController.approveBookController)

// path for Admin all Users....
route.get('/all-users', jwtAdminMiddleware,userController.getAllUserController)

// path for update admin users....
route.put('/profile-update',jwtAdminMiddleware,multerConfig.single("profile"),userController.editAdminProfileController)




// routes export
module.exports = route