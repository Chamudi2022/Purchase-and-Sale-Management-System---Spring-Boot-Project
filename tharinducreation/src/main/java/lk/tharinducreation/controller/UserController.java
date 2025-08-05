package lk.tharinducreation.controller;

import java.time.LocalDateTime;
import java.util.ArrayList;
import java.util.List;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.security.core.Authentication;
import org.springframework.security.core.context.SecurityContextHolder;
import org.springframework.security.crypto.bcrypt.BCryptPasswordEncoder;
import org.springframework.web.bind.annotation.DeleteMapping;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;
import org.springframework.web.servlet.ModelAndView;

import lk.tharinducreation.dao.UserDao;
import lk.tharinducreation.entity.Privilage;
import lk.tharinducreation.entity.User;
import org.springframework.web.bind.annotation.PutMapping;

// due to run mappping  -- implement karana mapping siyalla servelet container ekata add we
@RestController // need to run mappings
public class UserController {

	// request mapping for load user UI [url ---> /user]
	@RequestMapping(value = "/user")
	// mapping function
	// ModelAndView ----- return html
	public ModelAndView loadUserUI() {
		// ModelAndView is a return type. so, creating function

		// carraying a authentication object using SecurityContextHolder , requesting
		// the context using getContext(), meet authentication object using
		// getAuthentication()
		// security details write in security file. this details are added to
		// SecurityContextHolder
		Authentication auth = SecurityContextHolder.getContext().getAuthentication();
		// near auth -- all details of logged user

		// log unu user ge user object eka
		User logedUser = userDao.getByUsername(auth.getName()); // authentication object eken user ge name eka gannawa

		// create instance ModelAndView
		ModelAndView userUI = new ModelAndView();

		// add UI
		userUI.setViewName("user.html");
		userUI.addObject("loggedusername", auth.getName()); // name of the data model , value --- getting name of the
															// logged user.
		userUI.addObject("loggeduserphoto", logedUser.getUser_photo()); // --- getting photo of the logged user.
		userUI.addObject("title", "Tharindu Creation : User Management"); // pass the tiltle from backend to frontend
		return userUI;
	}

	// creating an instance userDao reason --> returning data using dao.
	@Autowired
	private UserDao userDao; // generate instance

	@Autowired
	private UserPrivilageController userPrivilageController;

	@Autowired // generate instance
	private BCryptPasswordEncoder bCryptPasswordEncoder; // can get instance here - reason: created method of
															// BCryptPasswordEncoder in configuration.java and it
															// converted to bean
	// password should be encrypted. so need to create decrypt instance

	// taking information of user and return to backend

	// request mapping for get privilage all data [url ---> /user/alldata this
	// url is used for purpose of testing]
	@GetMapping(value = "/user/alldata", produces = "application/json") // define type of data using produce

	// define function --> findAllData
	// should be return a list. generic type is used by list reason --> should
	// return privilage data
	public List<User> findAllData() {
		// check loged user authorization
		// searching who are logged to the module
		Authentication auth = SecurityContextHolder.getContext().getAuthentication();
		Privilage userPrivilage = userPrivilageController.getPrivilageByUserPrivilage(auth.getName(), "privilage");
		if (userPrivilage.getPrivi_select()) {
			return userDao.findAll(auth.getName()); // ordering the table desending order using primary
													// key after data comes by findAll
			// userDao.java is inherited JpaRepository. So then can used findAll() here
		} else {
			return new ArrayList<>(); // not permissin. so, pass empty array
		}

	}

	// user record is deleted. this means status is change to removed
	@DeleteMapping(value = "/user/delete")
	public String deleteUser(@RequestBody User user) { // send with the data object (object come from
														// frontend to backend) via post. object has
														// primary key. this object can access using
														// @RequestBody
		// user is the object (frontend), so type should user

		// check loged user authorization
		// searching who are logged to the module
		Authentication auth = SecurityContextHolder.getContext().getAuthentication();
		// logged user object
		User logedUser = userDao.getByUsername(auth.getName());
		// add privilage to user module
		Privilage userPrivilage = userPrivilageController.getPrivilageByUserPrivilage(auth.getName(), "user");
		if (userPrivilage.getPrivi_delete()) {
			if (user.getId() == null) {
				return "Delete Not Completed : User isn't exist...!";
			}

			// An ID is sent from the frontend. But the db doesn't have that id
			User extUserById = userDao.getReferenceById(user.getId()); // getReferenceById is a
																						// function,
																						// auto generated to primary
																						// key. so
																						// aren't create function

			if (extUserById == null) {
				return "Delete Not Completed : User isn't exist...!";
			}


			// object is saved directly
			// try catch should write dueto access with database
			try {
				user.setStatus(false);
				user.setDeleted_datetime(LocalDateTime.now()); // getting current date time
				user.setDeleted_user(logedUser.getId()); // id of logged user to the system. this id come from db

				userDao.save(user); // persists (saves or updates) the user object into the database.
				return "OK";

			} catch (Exception e) {
				return "Delete not completed :" + e.getMessage(); // exception.getMessage -- get the error message what
																	// is
																	// resaon to can't delete
			}

		} else {
			return "Delete not completed : You haven't Privilage";
		}

	}

	// request post mapping for insert user data [url ---> /user/insert]
	@PostMapping(value = "/user/insert")
	public String insertUser(@RequestBody User user) { // send with the data object (object come from
														// frontend to backend) via post. object has
														// primary key. this object can access using
														// @RequestBody
		// user is the object (frontend), so type should user

		// check loged user authorization
		// searching who are logged to the module
		Authentication auth = SecurityContextHolder.getContext().getAuthentication();
		// logged user object
		User logedUser = userDao.getByUsername(auth.getName());
		// add privilage to user module
		Privilage userPrivilage = userPrivilageController.getPrivilageByUserPrivilage(auth.getName(), "user");
		if (userPrivilage.getPrivi_insert()) {
			// check duplicate
			User extUserByEmail = userDao.getByEmail(user.getEmail()); // getByEmail should be defined under
																		// UserDao
			// this record has been saved in db
			if (extUserByEmail != null) {
				return "Save Not Completed : Enterd Email " + user.getEmail() + " Value is already existed...!";
			}

			// object is saved directly
			// try catch should write dueto access with database

			try {
				user.setPassword(bCryptPasswordEncoder.encode(user.getPassword()));
				user.setAdded_user(logedUser.getId()); // id of logged user to the system. this id come from db
				user.setAdded_datetime(LocalDateTime.now()); // getting current date time

				userDao.save(user); // persists (saves or updates) the user object into the database.
				return "OK";

			} catch (Exception e) {
				return "Insert not completed :" + e.getMessage(); // exception.getMessage -- get the error message what
																	// is
																	// resaon to can't delete
			}

		} else {
			return "Insert not completed : You haven't Privilage";
		}

	}

	// request put mapping for insert user data [url ---> /user/update]
	@PutMapping(value = "/user/update")
	public String updateUser(@RequestBody User user) { // send with the data object (object come from
														// frontend to backend) via post. object has
														// primary key. this object can access using
														// @RequestBody
		// user is the object (frontend), so type should user

		// check loged user authorization
		// searching who are logged to the module
		Authentication auth = SecurityContextHolder.getContext().getAuthentication();
		// logged user object
		User logedUser = userDao.getByUsername(auth.getName());
		// add privilage to user module
		Privilage userPrivilage = userPrivilageController.getPrivilageByUserPrivilage(auth.getName(), "user");
		if (userPrivilage.getPrivi_update()) {
            //check exisiting
			if (user.getId() == null) {
				return "Update Not Completed : User isn't exist...!";
			}

			// An ID is sent from the frontend. But the db doesn't have that id
			User extUserById = userDao.getReferenceById(user.getId()); // getReferenceById is a
																						// function,
																						// auto generated to primary
																						// key. so
																						// aren't create function

			if (extUserById == null) {
				return "Update Not Completed : User isn't exist...!";
			}

			// duplicate check
			User extUserByEmail = userDao.getByEmail(user.getEmail()); // getByEmail should be defined under
																		// UserDao
			// this record has been saved in db
			if (extUserByEmail != null) {
				return "Update Not Completed : Enterd Email " + user.getEmail() + " Value is already existed...!";
			}

			// object is saved directly
			// try catch should write dueto access with database

			try {
				// user.setPassword(bCryptPasswordEncoder.encode(user.getPassword()));
				user.setUpdated_datetime(LocalDateTime.now()); // getting current date time
				user.setUpdated_user(logedUser.getId()); 

				userDao.save(user); // persists (saves or updates) the user object into the database.
				return "OK";

			} catch (Exception e) {
				return "Update not completed :" + e.getMessage(); // exception.getMessage -- get the error message what
																	// is
																	// resaon to can't delete
			}

		} else {
			return "Update not completed : You haven't Privilage";
		}

	}

}
