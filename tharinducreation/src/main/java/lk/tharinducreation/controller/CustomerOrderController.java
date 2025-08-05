package lk.tharinducreation.controller;

import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.RestController;
import org.springframework.web.servlet.ModelAndView;

import lk.tharinducreation.dao.*;
import lk.tharinducreation.entity.CustomerOrder;
import lk.tharinducreation.entity.CustomerOrderHasItem;
import lk.tharinducreation.entity.Privilage;
import lk.tharinducreation.entity.User;

import java.time.LocalDateTime;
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
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.PutMapping;

// due to run mappping  -- implement karana mapping siyalla servelet container ekata add we
@RestController // need to run mappings
public class CustomerOrderController {


	// creating an instance CustomerOrderDao reason --> returning data using dao.

	// but dao is a interface. so can't implement instance. can implement an
	// instance @Autowired

	// creating an instance CustomerOrderDao reason --> returning data using dao.

	@Autowired // generate instance
	private CustomerOrderDao customerOrderDao;

	@Autowired // generate instance
	private UserDao userDao;

	@Autowired // generate instance
	private CustomerOrderStatusDao customerorderStatusDao;

	@Autowired
	private UserPrivilageController userPrivilageController;

   
	// taking information of Customerorder and return to backend

	// request mapping for load customerorder UI [url ---> /customerorder]
	@RequestMapping(value = "/customerorder")
	// mapping function
	// ModelAndView ----- return html
	public ModelAndView loadCustomerOrderUI() {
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
		ModelAndView customerOrderUI = new ModelAndView();
		// add UI
		customerOrderUI.setViewName("customerorder.html");
		customerOrderUI.addObject("loggedusername", auth.getName()); // name of the data model , value --- getting name of
																// the logged user.
		customerOrderUI.addObject("loggeduserphoto", logedUser.getUser_photo()); // --- getting photo of the logged user.
		customerOrderUI.addObject("title", "Tharindu Creation : CustomerOrder Management"); // pass the tiltle from backend to
																					// frontend
		return customerOrderUI;
	}

	  //customer invoice module eke customerwa select karama e customerge customer order eke status eka created wena orders customer order dropdown ekata enna oni.

	 // request mapping for get object [url ---> /customerorder/getCustomerOrderBycustomerCustomerStatus?customer_id= ]
	// url is used for purpose of testing]
	@GetMapping(value = "/customerorder/getCustomerOrderBycustomerCustomerStatus" , params = {"customer_id"} , produces = "application/json") // define type of data using produce
	public List<CustomerOrder> getCustomerOrderBycustomerCustomerStatus (@RequestParam("customer_id") Integer customer_id){
           // System.out.println(customerorderDao.getCustomerOrderBycustomerCustomerStatus(customer_id);
			return customerOrderDao.getCustomerOrderBycustomerCustomerStatus(customer_id); 
	}
    
	// request mapping for get customerorder all data [url ---> /customerorder/alldata this
	// url is used for putpose of testing]
	@GetMapping(value = "/customerorder/alldata", produces = "application/json") // define type of data using produce

	// define function --> findAllData
	// should be return a list. generic type is used by list reason --> should
	// return Customerorder data
	public List<CustomerOrder> findAllData() {
		// check loged user authorization
		// searching who are logged to the module
		Authentication auth = SecurityContextHolder.getContext().getAuthentication();
		Privilage userPrivilage = userPrivilageController.getPrivilageByUserPrivilage(auth.getName(), "customer_order");
		if (userPrivilage.getPrivi_select()) {
			return customerOrderDao.findAll(Sort.by(Direction.DESC, "id")); // ordering the table desending order using
																		// primary
																		// key after data comes by findAll
			// customerOrderDao.java is inherited JpaRepository. So then can used findAll() here
		} else {
			return new ArrayList<>(); // not permissin. so, pass empty array
		}

	}


	// request post mapping for insert customerorder data [url ---> /customerorder/insert]
	@PostMapping(value = "/customerorder/insert") // CustomerOrder - Entity , employee - js object
	public String saveCustomerOrderData(@RequestBody CustomerOrder customerorder) { // send with the data object (object come from
																		// frontend to backend) via post. this object
																		// can access using @RequestBody
		// customerorder is the object (frontend), so type should CustomerOrder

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
		Privilage userPrivilage = userPrivilageController.getPrivilageByUserPrivilage(auth.getName(), "customer_order");
		if (userPrivilage.getPrivi_insert()) {
			// duplicate check
			// -db eke unique damma. eyin return karana exception eke thiyena message eka
			// redable naha. client ta therenne naha. mema errors manually change karanna
			// oni userta therena widiyata.

			// when pass the object of customer_order from frontend to backend, this object has
			// unique value. ex- mobileno,nic,email. so, unique values can't insert to db.
			// error is occured. this can't understant to client.

			// checking if the unique values ​​sent from the front to the back are in the
			// db, if exisist show a error message to frontend

			// create CustomerOrder object
			CustomerOrder extCustomerOrderByMobileNo = customerOrderDao.getByMobileNo(customerorder.getMobileno()); // getByMobileNo should
																								// be
																								// defined under
																								// customerOrdrDao
			// this record has been saved in db
			if (extCustomerOrderByMobileNo != null) {
				return "Save Not Completed : Enterd Mobile No " + customerorder.getMobileno()
						+ " Value is already existed...!";
			}

			// object is saved directly
			// try catch should write dueto access with database
			try {
				// 1 save operator
				// what are the set from backend (set auto added data) -- auto added danne
				// required nisa
				customerorder.setAdded_datetime(LocalDateTime.now()); // getting current date time
				customerorder.setAdded_user(logedUser.getId()); // id of logged user to the system. this id come from db
				customerorder.setCustomerorderno(customerOrderDao.getNextCustomerOrderNo()); // getNextCustomerOrderNo has been defined under customerOrderDao.
																	// reason - auto increment next customerOrderno in db

				// 2 save operator
				//association eke thiyena main side eka block karanawa. so main side eka nathiwa submit karanna baha.required nisa. main side eka add karanna oni. emanisa, list ekata siddawenawa loop ekakin read karala coi instance eken one by one read karanawa customerorder eka
                for (CustomerOrderHasItem coi :customerorder.getCustomerorderHasItemList() ) {
					coi.setCustomerorder_id(customerorder);
					
				}
				// accsess data using dao
			    customerOrderDao.save(customerorder); // customerorder is the entity

              
				return "OK";
				
			} catch (Exception e) {
				return "Save not completed :" + e.getMessage(); // exception.getMessage -- get the error message what is
																// resaon to can't save
			}

		} else {
			return "Insert not completed : You haven't Privilage";
		}
	}


	// customerorder record is deleted. this means status is change to removed
	@DeleteMapping(value = "/customerorder/delete")
	public String deleteCustomerOrder(@RequestBody CustomerOrder customerorder) { // send with the data object (object come from
																	// frontend to backend) via post. object has primary
																	// key. this object can access using @RequestBody
		//customerOrder is the object (frontend), so type should CustomerOrder

		// check loged user authorization -- if someone try to delete data unauthorized
		// customerOrder is the object (frontend), so type should CustomerOrder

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
		// add privilage to CustomerOrder module
		Privilage userPrivilage = userPrivilageController.getPrivilageByUserPrivilage(auth.getName(), "customer_order");
		if (userPrivilage.getPrivi_delete()) {
            //check ext
			if (customerorder.getId() == null) {
				return "Delete Not Completed : Customer Order isn't exist...!";
			}

			// An ID is sent from the frontend. But the db doesn't have that id
			CustomerOrder extCustomerOrderById = customerOrderDao.getReferenceById(customerorder.getId()); // getReferenceById is a
																						// function,
																						// auto generated to primary
																						// key. so
																						// aren't create function

			if ( extCustomerOrderById== null) {
				return "Delete Not Completed : Customer Order isn't exist...!";
			}

			// object is saved directly
			// try catch should write dueto access with database
			try {
				// 1 save operator
				// what are the set from backend (set auto added data) -- auto added danne
				// required nisa
				customerorder.setDeleted_datetime(LocalDateTime.now()); // getting current date time
				customerorder.setDeleted_user(logedUser.getId()); // id of logged user to the system. this id come from db

				// why use extCustomerorderById instead customerorder only delete
				// if change records in customerorder object, delete works with updated records. but
				// we only want to change status to removed. firstly check whether exisisting,
				// if exisisting changing customerorder record and update.

				// change the status
				extCustomerOrderById.setCustomerorderstatus_id(customerorderStatusDao.getReferenceById(5)); // requesting object of
																								// customerorderStatus. for
																								// get
																								// customerorderStatus so use
																								// customerorderStatusDao in
																								// customerorderController
				// getReferenceById can send value of primary key. so removed id is 5. it send

				// 2 delete operator
				//association eke thiyena main side eka block karanawa. so main side eka nathiwa submit karanna baha.required nisa. main side eka add karanna oni. emanisa, list ekata siddawenawa loop ekakin read karala coi instance eken one by one read karanawa customerorder eka
                for (CustomerOrderHasItem coi :customerorder.getCustomerorderHasItemList() ) {
					coi.setCustomerorder_id(customerorder);
					
				}	
				
				// accsess data using dao
				customerOrderDao.save(extCustomerOrderById); // customerorder is the entity
				// save wala wenne update wimak. customerorder is object. it has pk
				// customerorderDao.delete(customerorder); record ekak db eken delete kirima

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

	// request put mapping for update customerorder data [url ---> /customerorder/update]
	@PutMapping(value = "/customerorder/update")
	public String updateCustomerorderData(@RequestBody CustomerOrder customerorder) { // send with the data object (object come from
																		// frontend to backend) via post. object has
																		// primary key. this object can access using
																		// @RequestBody
		// customerorder is the object (frontend), so type should Customerorder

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
		Privilage userPrivilage = userPrivilageController.getPrivilageByUserPrivilage(auth.getName(), "customer_order");
		if (userPrivilage.getPrivi_update()) {
              //check ext
			if (customerorder.getId() == null) {
				return "Update Not Completed : Customer Order isn't exist...!";
			}

			// An ID is sent from the frontend. But the db doesn't have that id
			CustomerOrder extById = customerOrderDao.getReferenceById(customerorder.getId()); // getReferenceById is a function, auto
																				// generated to primary key. so aren't
																				// create function

			if (extById == null) {
				return "Update Not Completed : Customer Order isn't exist...!";
			}

			// duplicate check -db eke unique damma. eyin return karana exception eke
			// thiyena message eka redable naha. client ta therenne naha. mema errors
			// manually change karanna oni userta therena widiyata

			// when pass the object of customerorder from frontend to backend, this object has
			// unique value. ex- mobileno,nic,email. so, unique values can't insert to db.
			// error is occured. this can't understant to client.

			// checking if the unique values ​​sent from the front to the back are in the
			// db, if exisist show a error message to frontend

			// create Customerorder object
			CustomerOrder extCustomerorderByMobileNo = customerOrderDao.getByMobileNo(customerorder.getMobileno()); // getByMobileNo should
																								// be
																								// defined under
																								// CustomerDaoDao
			// this record has been saved in db && checking whether same changed record and
			// exisisting record
			if (extCustomerorderByMobileNo != null && extCustomerorderByMobileNo.getId() != customerorder.getId()) {
				return "Update Not Completed : Enterd Mobile No " + customerorder.getMobileno()
						+ " Value is already existed...!";
			}

			// object is saved directly
			// try catch should write dueto access with database
			try {
				// 1 save operator
				// what are the set from backend (set auto added data) -- auto added danne
				// required nisa
				customerorder.setUpdated_datetime(LocalDateTime.now()); // getting current date time
				customerorder.setUpdated_user(logedUser.getId()); 

                
				// 2 update operator
				//association eke thiyena main side eka block karanawa. so main side eka nathiwa submit karanna baha.required nisa. main side eka add karanna oni. emanisa, list ekata siddawenawa loop ekakin read karala coi instance eken one by one read karanawa customerorder eka
                for (CustomerOrderHasItem coi :customerorder.getCustomerorderHasItemList() ) {
					coi.setCustomerorder_id(customerorder);
					
				}				

				// accsess data using dao
				customerOrderDao.save(customerorder); // customerorder is the entity

				// 3 dependencies
				// although customerorder status is changed

				return "OK";
			} catch (Exception e) {
				return "Update not completed :" + e.getMessage(); // exception.getMessage -- get the error message what
																	// is
																	// reason to can't save
			}
		} else {
			return "Update not completed : You haven't Privilage";
		}

	}

}
