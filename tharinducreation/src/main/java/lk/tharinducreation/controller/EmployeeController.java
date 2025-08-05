package lk.tharinducreation.controller;

import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;
import org.springframework.web.servlet.ModelAndView;

import lk.tharinducreation.dao.EmployeeDao;
import lk.tharinducreation.dao.EmployeeStatusDao;
import lk.tharinducreation.dao.RoleDao;
import lk.tharinducreation.dao.UserDao;
import lk.tharinducreation.entity.Employee;
import lk.tharinducreation.entity.Privilage;
import lk.tharinducreation.entity.Role;
import lk.tharinducreation.entity.User;

import java.time.LocalDateTime;
import java.util.ArrayList;
import java.util.HashSet;
import java.util.List;
import java.util.Set;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.data.domain.Sort;
import org.springframework.data.domain.Sort.Direction;
import org.springframework.security.core.Authentication;
import org.springframework.security.core.context.SecurityContextHolder;
import org.springframework.security.crypto.bcrypt.BCryptPasswordEncoder;
import org.springframework.web.bind.annotation.DeleteMapping;
import org.springframework.web.bind.annotation.GetMapping;

import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.PutMapping;

// due to run mappping  -- implement karana mapping siyalla servelet container ekata add we
@RestController // need to run mappings
public class EmployeeController {

	// creating an instance EmployeeDao reason --> returning data using dao.

	// but dao is a interface. so can't implement instance. can implement an
	// instance @Autowired

	// creating an instance EmployeeDao reason --> returning data using dao.

	@Autowired // generate instance
	private EmployeeDao employeeDao;

	@Autowired // generate instance
	private UserDao userDao;

	@Autowired // generate instance
	private EmployeeStatusDao employeeStatusDao;

	@Autowired // generate instance
	private BCryptPasswordEncoder bCryptPasswordEncoder; // can get instance here - reason: created method of
															// BCryptPasswordEncoder in configuration.java and it
															// converted to bean
	// password should be encrypted. so need to create decrypt instance

	@Autowired // generate instance
	private RoleDao roleDao;

	@Autowired
	private UserPrivilageController userPrivilageController;

	// taking information of Employee and return to backend

	// request mapping for load employee UI [url ---> /employee]
	@RequestMapping(value = "/employee")
	// mapping function
	// ModelAndView ----- return html
	public ModelAndView loadEmployeeUI() {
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
		ModelAndView employeeUI = new ModelAndView();
		// add UI
		employeeUI.setViewName("employee.html");
		employeeUI.addObject("loggedusername", auth.getName()); // name of the data model , value --- getting name of
																// the logged user.
	    employeeUI.addObject("loggeduserphoto", logedUser.getUser_photo()); // --- getting photo of the logged user.
		employeeUI.addObject("title", "Tharindu Creation : Employee Management"); // pass the tiltle from backend to
																					// frontend
		return employeeUI;
	}

	// request mapping for get employee all data [url ---> /employee/alldata this
	// url is used for putpose of testing]
	@GetMapping(value = "/employee/alldata", produces = "application/json") // define type of data using produce

	// define function --> findAllData
	// should be return a list. generic type is used by list reason --> should
	// return Employee data
	public List<Employee> findAllData() {
		// check loged user authorization
		// searching who are logged to the module
		Authentication auth = SecurityContextHolder.getContext().getAuthentication();
		Privilage userPrivilage = userPrivilageController.getPrivilageByUserPrivilage(auth.getName(), "privilage");
		if (userPrivilage.getPrivi_select()) {
			return employeeDao.findAll(Sort.by(Direction.DESC, "id")); // ordering the table desending order using
																		// primary
																		// key after data comes by findAll
			// employeeDao.java is inherited JpaRepository. So then can used findAll() here
		} else {
			return new ArrayList<>(); // not permissin. so, pass empty array
		}

	}

	// request mapping for get employee all data [url --->
	// /employee/listwithoutuseraccount this
	// url is used for putpose of testing]
	@GetMapping(value = "/employee/listwithoutuseraccount", produces = "application/json") // define type of data using
																							// produce

	// define function --> findAllData
	// should be return a list. generic type is used by list reason --> should
	// return Employee data
	public List<Employee> listWithoutUserAccount() {
		return employeeDao.listWithoutUserAccount(); // ordering the table desending order using primary
														// key after data comes by findAll
		// EmployeeDao.java is inherited JpaRepository. So then can used findAll() here
	}

	// request post mapping for insert employee data [url ---> /employee/insert]
	@PostMapping(value = "/employee/insert") // Employee - Entity , employee - js object
	public String saveEmployeeData(@RequestBody Employee employee) { // send with the data object (object come from
																		// frontend to backend) via post. this object
																		// can access using @RequestBody
		// employee is the object (frontend), so type should Employee

		// check loged user authorization
		// carraying a authentication object using SecurityContextHolder , requesting
		// the context using getContext(), meet authentication object using
		// getAuthentication()
		// security details write in security file. this details are added to
		// SecurityContextHolder
		Authentication auth = SecurityContextHolder.getContext().getAuthentication();
		// near auth -- all details of logged user

		// logged user object
		User logedUser = userDao.getByUsername(auth.getName());
		// add privilage to employee module
		Privilage userPrivilage = userPrivilageController.getPrivilageByUserPrivilage(auth.getName(), "Employee");
		if (userPrivilage.getPrivi_insert()) {
			// duplicate check
			// -db eke unique damma. eyin return karana exception eke thiyena message eka
			// redable naha. client ta therenne naha. mema errors manually change karanna
			// oni userta therena widiyata.

			// when pass the object of employee from frontend to backend, this object has
			// unique value. ex- mobileno,nic,email. so, unique values can't insert to db.
			// error is occured. this can't understant to client.

			// checking if the unique values ​​sent from the front to the back are in the
			// db, if exisist show a error message to frontend

			// create Employee object -- front end eken pass wena record eka database eke thiyena value ekai check kirirma.
			Employee extEmployeeByNic = employeeDao.getByNic(employee.getNic()); // getByNic should be defined under
																					// EmployeeDao
			// this record has been saved in db
			if (extEmployeeByNic != null) { //me nic eka exisit wenam
				// return "Save Not Completed : NIC is already exist...!";
				return "Save Not Completed : Enterd NIC " + employee.getNic() + " Value is already existed...!";
			}

			Employee extEmployeeByEmail = employeeDao.getByEmail(employee.getEmail()); // getByEmail should be defined
																						// under
																						// EmployeeDao
			// this record has been saved in db
			if (extEmployeeByEmail != null) {
				return "Save Not Completed : Enterd Email " + employee.getEmail() + " Value is already existed...!";
			}

			Employee extEmployeeByMobileNo = employeeDao.getByMobileNo(employee.getMobileno()); // getByMobileNo should
																								// be
																								// defined under
																								// EmployeeDao
			// this record has been saved in db
			if (extEmployeeByMobileNo != null) {
				return "Save Not Completed : Enterd Mobile No " + employee.getMobileno()
						+ " Value is already existed...!";
			}

			// object is saved directly
			// try catch should write dueto access with database
			try {
				// 1 save operator
				// what are the set from backend (set auto added data) -- auto added danne
				// required nisa
				employee.setAdded_datetime(LocalDateTime.now()); // getting current date time
				employee.setAdded_user(logedUser.getId()); // id of logged user to the system. this id come from db
				employee.setEmployeeno(employeeDao.getNextEmpNo()); // getNextEmpNo has been defined under employeeDao.
																	// reason - auto increment next employeeno in db

				// 2 save operator
				// accsess data using dao
				Employee newEmployee = employeeDao.save(employee); // employee is the entity

				// 3 dependencies

				// checking whether need a user account , if want a user account then create
				if (employee.getEmployeedesignation_id().getUseraccount()) {
					// creating user account
					User user = new User(); // call empty constructor
					user.setUsername(employee.getEmployeeno());
					//photo eka optional nisa if els liyanawa
					//aluthin add wena employee lage photo eka user photo eka lesa auto save wenawa.
					if (employee.getEmp_photo() != null) {  //employee photo eka null nowenam
						user.setUser_photo(employee.getEmp_photo()); //employee ge photo eka set karanwa users lata
					} else {
						
					}
					user.setEmail(employee.getEmail());
					user.setStatus(true);
					user.setAdded_datetime(LocalDateTime.now());
					user.setAdded_user(1);
					user.setEmployee_id(newEmployee);
					user.setPassword(bCryptPasswordEncoder.encode(employee.getNic())); // password should be encrypted.
																						// so need to
					user.setEmployee_id(employeeDao.getByNic(employee.getNic()));
					// create decrypt instance
					// encode kare one way nisa

					// create role set <entity Role>
					// set is created by HashSet
					Set<Role> roles = new HashSet<>();
					// A Role object request from RoleDao
					Role role = roleDao.getReferenceById(employee.getEmployeedesignation_id().getRoleid());
					// object of role set to roles
					roles.add(role);

					// create RoleDao above before add roles here
					user.setRoles(roles);
					// save user
					userDao.save(user);
				}

				return "OK";
			} catch (Exception e) {
				return "Save not completed :" + e.getMessage(); // exception.getMessage -- get the error message what is
																// resaon to can't save
			}

		} else {
			return "Insert not completed : You haven't Privilage";
		}
	}

	// employee record is deleted. this means status is change to removed
	@DeleteMapping(value = "/employee/delete")
	public String deleteEmployee(@RequestBody Employee employee) { // send with the data object (object come from
																	// frontend to backend) via post. object has primary
																	// key. this object can access using @RequestBody
		// employee is the object (frontend), so type should Employee

		// check loged user authorization -- if someone try to delete data unauthorized
		// employee is the object (frontend), so type should Employee

		// check loged user authorization
		// carraying a authentication object using SecurityContextHolder , requesting
		// the context using getContext(), meet authentication object using
		// getAuthentication()
		// security details write in security file. this details are added to
		// SecurityContextHolder
		Authentication auth = SecurityContextHolder.getContext().getAuthentication();
		// near auth -- all details of logged user

		// logged user object
		User logedUser = userDao.getByUsername(auth.getName());
		// add privilage to employee module
		Privilage userPrivilage = userPrivilageController.getPrivilageByUserPrivilage(auth.getName(), "Employee");
		if (userPrivilage.getPrivi_delete()) {
            //check ext
			if (employee.getId() == null) {
				return "Delete Not Completed : Employee isn't exist...!";
			}

			// An ID is sent from the frontend. But the db doesn't have that id
			Employee extEmployeeById = employeeDao.getReferenceById(employee.getId()); // getReferenceById is a
																						// function,
																						// auto generated to primary
																						// key. so
																						// aren't create function

			if (extEmployeeById == null) {
				return "Delete Not Completed : Employee isn't exist...!";
			}

			// object is saved directly
			// try catch should write dueto access with database
			try {
				// 1 save operator
				// what are the set from backend (set auto added data) -- auto added danne
				// required nisa
				employee.setDelete_datetime(LocalDateTime.now()); // getting current date time
				employee.setDelete_user(logedUser.getId()); // id of logged user to the system. this id come from db

				// why use extEmployeeById instead employee only delete
				// if change records in employee object, delete works with updated records. but
				// we only want to change status to removed. firstly check whether exisisting,
				// if exisisting changing employee record and update.

				// change the status
				extEmployeeById.setEmployeestatus_id(employeeStatusDao.getReferenceById(3)); // requesting object of
																								// EmployeeStatus. for
																								// get
																								// EmployeeStatus so use
																								// EmployeeStatusDao in
																								// EmployeeController
				// getReferenceById can send value of primary key. so removed id is 3. it send

				// 2 delete operator
				// accsess data using dao
				employeeDao.save(extEmployeeById); // employee is the entity
				// save wala wenne update wimak. employee is object. it has pk
				// employeeDao.delete(employee); record ekak db eken delete kirima

				// 3 dependencies

				return "OK";
			} catch (Exception e) {
				return "Delete not competed :" + e.getMessage(); // exception.getMessage -- get the error message what
																	// is
			} // resaon to can't delete
		} else {
			return "Delete not completed : You haven't Privilage";
		}

	}

	// request put mapping for update employee data [url ---> /employee/update]
	@PutMapping(value = "/employee/update")
	public String updateEmployeeData(@RequestBody Employee employee) { // send with the data object (object come from
																		// frontend to backend) via post. object has
																		// primary key. this object can access using
																		// @RequestBody
		// employee is the object (frontend), so type should Employee

		// check loged user authorization -- if someone try to update data unauthorized
		// carraying a authentication object using SecurityContextHolder , requesting
		// the context using getContext(), meet authentication object using
		// getAuthentication()
		// security details write in security file. this details are added to
		// SecurityContextHolder
		Authentication auth = SecurityContextHolder.getContext().getAuthentication();
		// near auth -- all details of logged user

		// logged user object
		User logedUser = userDao.getByUsername(auth.getName());
		// add privilage to employee module
		Privilage userPrivilage = userPrivilageController.getPrivilageByUserPrivilage(auth.getName(), "Employee");
		if (userPrivilage.getPrivi_update()) {
              //check ext
			if (employee.getId() == null) {
				return "Update Not Completed : Employee isn't exist...!";
			}

			// An ID is sent from the frontend. But the db doesn't have that id
			Employee extById = employeeDao.getReferenceById(employee.getId()); // getReferenceById is a function, auto
																				// generated to primary key. so aren't
																				// create function

			if (extById == null) {
				return "Update Not Completed : Employee isn't exist...!";
			}

			// duplicate check -db eke unique damma. eyin return karana exception eke
			// thiyena message eka redable naha. client ta therenne naha. mema errors
			// manually change karanna oni userta therena widiyata

			// when pass the object of employee from frontend to backend, this object has
			// unique value. ex- mobileno,nic,email. so, unique values can't insert to db.
			// error is occured. this can't understant to client.

			// checking if the unique values ​​sent from the front to the back are in the
			// db, if exisist show a error message to frontend

			// create Employee object
			Employee extEmployeeByNic = employeeDao.getByNic(employee.getNic()); // getByNic should be defined under
																					// EmployeeDao
			// this record has been saved in db && checking whether same changed record and
			// exisisting record
			if (extEmployeeByNic != null && extEmployeeByNic.getId() != employee.getId()) {
				// return "Save Not Completed : NIC is already exist...!";
				return "Update Not Completed : Enterd NIC " + employee.getNic() + " Value is already existed...!";
			}

			Employee extEmployeeByEmail = employeeDao.getByEmail(employee.getEmail()); // getByEmail should be defined
																						// under
																						// EmployeeDao
			// this record has been saved in db && checking whether same changed record and
			// exisisting record
			if (extEmployeeByEmail != null && extEmployeeByEmail.getId() != employee.getId()) {
				return "Update Not Completed : Enterd Email " + employee.getEmail() + " Value is already existed...!";
			}

			Employee extEmployeeByMobileNo = employeeDao.getByMobileNo(employee.getMobileno()); // getByMobileNo should
																								// be
																								// defined under
																								// EmployeeDao
			// this record has been saved in db && checking whether same changed record and
			// exisisting record
			if (extEmployeeByMobileNo != null && extEmployeeByMobileNo.getId() != employee.getId()) {
				return "Update Not Completed : Enterd Mobile No " + employee.getMobileno()
						+ " Value is already existed...!";
			}

			// object is saved directly
			// try catch should write dueto access with database
			try {
				// 1 save operator
				// what are the set from backend (set auto added data) -- auto added danne
				// required nisa
				employee.setUpdate_datetime(LocalDateTime.now()); // getting current date time
				employee.setUpdate_user(logedUser.getId()); 

				// 2 delete operator
				// accsess data using dao
				employeeDao.save(employee); // employee is the entity

				// 3 dependencies
				// although employee status is changed

				return "OK";
			} catch (Exception e) {
				return "Update not completed :" + e.getMessage(); // exception.getMessage -- get the error message what
																	// is
																	// resaon to can't save
			}
		} else {
			return "Delete not completed : You haven't Privilage";
		}

	}

}
