package lk.tharinducreation.controller;

import org.springframework.web.bind.annotation.RestController;
import org.springframework.web.servlet.ModelAndView;

import lk.tharinducreation.dao.PrivilageDao;
import lk.tharinducreation.entity.Privilage;

import java.util.ArrayList;
import java.util.List;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.data.domain.Sort;
import org.springframework.data.domain.Sort.Direction;
import org.springframework.security.core.Authentication;
import org.springframework.security.core.context.SecurityContextHolder;
import org.springframework.web.bind.annotation.DeleteMapping;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.PutMapping;
import org.springframework.web.bind.annotation.RequestBody;

// due to run mappping  -- implement karana mapping siyalla servelet container ekata add we
@RestController // need to run mappings
public class PrivilageController {

	// taking information of privilage and return to backend

	// request mapping for load privilage UI [url ---> /privilage]
	@GetMapping(value = "/privilage")
	// mapping function
	// ModelAndView ----- return html
	public ModelAndView loadPrivilageUI() {
		// ModelAndView is a return type. so, creating function

		// carraying a authentication object using SecurityContextHolder , requesting
		// the context using getContext(), meet authentication object using
		// getAuthentication()
		// security details write in security file. this details are added to
		// SecurityContextHolder
		Authentication auth = SecurityContextHolder.getContext().getAuthentication();
		// near auth -- all details of logged user

		// log unu user ge user object eka
		//User logedUser = userDao.getByUsername(auth.getName()); // authentication object eken user ge name eka gannawa

		// create instance ModelAndView
		ModelAndView privilageUI = new ModelAndView();
		// add UI
		privilageUI.setViewName("privilage.html");
		privilageUI.addObject("loggedusername", auth.getName()); // name of the data model , value --- getting name of the logged user.
		//privilageUI.addObject("loggeduserphoto", logedUser.getUser_photo()); // --- getting photo of the logged user.
		privilageUI.addObject("title", "Tharindu Creation : Privilage Management"); // pass the tiltle from backend to frontend
		return privilageUI;

	}

	// creating an instance privilageDao reason --> returning data using dao.
	@Autowired
	private PrivilageDao privilageDao; // generate instance

	@Autowired
	private UserPrivilageController userPrivilageController;

	
	// taking information of privilage and return to backend

	// request mapping for get privilage all data [url ---> /privilage/alldata this
	// url is used for putpose of testing]
	@GetMapping(value = "/privilage/alldata", produces = "application/json") // define type of data using produce

	// define function --> findAllData
	// should be return a list. generic type is used by list reason --> should
	// return privilage data
	public List<Privilage> findAllData() {
		// check loged user authorization
		// searching who are logged to the module
		Authentication auth = SecurityContextHolder.getContext().getAuthentication();
		//add privilage to privilage module
		Privilage userPrivilage = userPrivilageController.getPrivilageByUserPrivilage(auth.getName(), "privilage");
		if (userPrivilage.getPrivi_select()) {
			return privilageDao.findAll(Sort.by(Direction.DESC, "id")); // ordering the table desending order using primary
																	// key after data comes by findAll
		// privilageDao.java is inherited JpaRepository. So then can used findAll() here
		} else {
			return new ArrayList<>();  //not permissin. so, pass empty array
		}
		
	}

	// request post mapping for insert privilage data [url ---> /privilage/insert]
	@PostMapping(value = "/privilage/insert")
	public String savePrivilageData(@RequestBody Privilage privilage) { // send with the data object (object come from
																		// frontend to backend) via post. this object
																		// can access using @RequestBody
		// privilage is the object (frontend), so type should Privilage

		// check loged user authorization
		// searching who are logged to the module
		Authentication auth = SecurityContextHolder.getContext().getAuthentication();
		
		Privilage userPrivilage = userPrivilageController.getPrivilageByUserPrivilage(auth.getName(), "privilage");
		if (userPrivilage.getPrivi_insert()) {
			// duplicate check
			// db eke unique damma. eyin return karana exception eke thiyena message eka
			// redable naha. client ta therenne naha. mema errors manually change karanna
			// oni userta therena widiyata

			// checking duplicate role relating modules
			// create Privilage object
			Privilage extPrivilage = privilageDao.getPrivilageByRoleModule(privilage.getRole_id().getId(),
			// logged user object
					privilage.getPrivilagemodule_id().getId()); // getPrivilageByRoleModule should be defined under
																// PrivilageDao
			// this record has been saved in db
			if (extPrivilage != null) {
				return "Save not completed : Privilage Allready Exist";

			}
			// getRole_id().getId() - mewidiyata gaththe, getRole_id() is a object. so
			// requesting pk from object
			// getPrivilagemodule_id().getId() - mewidiyata gaththe, getPrivilagemodule_id()
			// is a object. so requesting pk from object

			// object is saved directly
			// try catch should write dueto access with database
			try {

				// 2 save operator
				// accsess data using dao
				privilageDao.save(privilage); // privilage is the entity

				// 3 dependencies

				return "OK";
			} catch (Exception e) {
				return "Save not completed :" + e.getMessage(); // exception.getMessage -- get the error message what is
																// resaon to can't save
			}

		} else {
			return "Save not completed : You haven't Privilage";
		}

	}

	// request put mapping for update privilage data [url ---> /privilage/update]
	@PutMapping(value = "/privilage/update")
	public String updatePrivilageData(@RequestBody Privilage privilage) { // send with the data object (object come from
																			// frontend to backend) via post. object has
																			// primary key. this object can access using
																			// @RequestBody
		// privilage is the object (frontend), so type should Privilage

		// check loged user authorization
		// searching who are logged to the module
		Authentication auth = SecurityContextHolder.getContext().getAuthentication();
		//add privilage to privilage module
		Privilage userPrivilage = userPrivilageController.getPrivilageByUserPrivilage(auth.getName(), "privilage");
		if (userPrivilage.getPrivi_update()) {
			 
		// check exis
		// check loged user authorization -- if someone try to update data unauthorized
		if (privilage.getId() == null) {
			return "Update Not Completed : Privilage isn't exist...!";
		}

		// An ID is sent from the frontend. But the db doesn't have that id
		Privilage extById = privilageDao.getReferenceById(privilage.getId()); // getReferenceById is a function, auto
																				// generated to primary key. so aren't
																				// create function

		if (extById == null) {
			return "Update Not Completed : Privilage isn't exist...!";
		}

		// duplicate check -db eke unique damma. eyin return karana exception eke
		// thiyena message eka redable naha. client ta therenne naha. mema errors
		// manually change karanna oni userta therena widiyata

		// checking duplicate role relating modules
		// create Privilage object
		Privilage extPrivilage = privilageDao.getPrivilageByRoleModule(privilage.getRole_id().getId(),
				privilage.getPrivilagemodule_id().getId()); // getPrivilageByRoleModule should be defined under
															// PrivilageDao
		// this record has been saved in db && checking whether same changed record and
		// exisisting record
		if (extPrivilage != null && extPrivilage.getId() != privilage.getId()) {
			return "Update not completed : Privilage Allready Exist";

		}
		// getRole_id().getId() - mewidiyata gaththe, getRole_id() is a object. so
		// requesting pk from object
		// getPrivilagemodule_id().getId() - mewidiyata gaththe, getPrivilagemodule_id()
		// is a object. so requesting pk from object

		// object is saved directly
		// try catch should write dueto access with database
		try {

			// 2 update operator
			// accsess data using dao
			privilageDao.save(privilage); // privilage is the entity

			// 3 dependencies

			return "OK";
		} catch (Exception e) {
			return "Update not completed :" + e.getMessage(); // exception.getMessage -- get the error message what is
																// resaon to can't save
		}
		} else {
			return "Update not completed : You haven't Privilage";
		}


	}

	// privilage record is deleted. this means status is change to removed
	@DeleteMapping(value = "/privilage/delete")
	public String deletePrivilage(@RequestBody Privilage privilage) { // send with the data object (object come from
																		// frontend to backend) via post. object has
																		// primary key. this object can access using
																		// @RequestBody
		// privilage is the object (frontend), so type should Privilage

		// check loged user authorization
		// searching who are logged to the module
		Authentication auth = SecurityContextHolder.getContext().getAuthentication();
		//add privilage to privilage module
		Privilage userPrivilage = userPrivilageController.getPrivilageByUserPrivilage(auth.getName(), "privilage");
		if (userPrivilage.getPrivi_delete()) {
			// check exis
            if (privilage.getId() == null) {
				return "Delete Not Completed : Privilage isn't exist...!";
			}

			// An ID is sent from the frontend. But the db doesn't have that id
			Privilage extPrivilageById = privilageDao.getReferenceById(privilage.getId()); // getReferenceById is a
																						// function,
																						// auto generated to primary
																						// key. so
																						// aren't create function

			if (extPrivilageById == null) {
				return "Delete Not Completed : Employee isn't exist...!";
			}
		// object is saved directly
		// try catch should write dueto access with database
		try {

			// 1 delete operator

			// setting false the all privilage -- reason data I am not usefull to keep
			// status and erase record
			privilage.setPrivi_select(false);
			privilage.setPrivi_insert(false);
			privilage.setPrivi_update(false);
			privilage.setPrivi_delete(false);

			// accsess data using dao
			privilageDao.save(privilage); // privilage is the entity
			// save wala wenne update wimak. privilage is object. it has pk
			// privilageDao.delete(privilage); record ekak db eken delete kirima

			return "OK";
		} catch (Exception e) {
			return "Delete not completed :" + e.getMessage(); // exception.getMessage -- get the error message what is
																// resaon to can't delete
		}

		} else {
			return "Delete not completed : You haven't Privilage";
		}

		
	}



}
