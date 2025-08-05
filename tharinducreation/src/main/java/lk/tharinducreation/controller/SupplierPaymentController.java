package lk.tharinducreation.controller;

import java.time.LocalDateTime;
import java.util.ArrayList;
import java.util.List;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.security.core.Authentication;
import org.springframework.security.core.context.SecurityContextHolder;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;
import org.springframework.web.servlet.ModelAndView;


import lk.tharinducreation.dao.SupplierPaymentDao;
import lk.tharinducreation.dao.UserDao;
import lk.tharinducreation.entity.Privilage;
import lk.tharinducreation.entity.SupplierPayment;
import lk.tharinducreation.entity.User;

// due to run mappping  -- implement karana mapping siyalla servelet container ekata add we
@RestController // need to run mappings
public class SupplierPaymentController {


	// taking information of SupplierPayment and return to backend

	// request mapping for load supplierpayment UI [url ---> /supplierpayment]
	@RequestMapping(value = "/supplierpayment")
	// mapping function
	// ModelAndView ----- return html
	public ModelAndView loadSupplierPaymentUI() {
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
		ModelAndView supplierpaymentUI = new ModelAndView();
		// add UI
		supplierpaymentUI.setViewName("supplierpayment.html");
		supplierpaymentUI.addObject("loggedusername", auth.getName()); // name of the data model , value --- getting name of
															// the logged user.
		supplierpaymentUI.addObject("loggeduserphoto", logedUser.getUser_photo()); // --- getting photo of the logged user.
		supplierpaymentUI.addObject("title", "Tharindu Creation : Supplier Payment Management"); // pass the tiltle from backend to
																			// frontend
		return supplierpaymentUI;
	}

	// creating an instance supplierPaymentDao reason --> returning data using dao.
	@Autowired
	private SupplierPaymentDao supplierPaymentDao; // generate instance

	@Autowired
	private UserPrivilageController userPrivilageController;

	@Autowired
	private UserDao userDao;

	// taking information of privilage and return to backend

	// request mapping for get item all data [url ---> /supplierpayment/alldata this
	// url is used for purpose of testing]
	@GetMapping(value = "/supplierpayment/alldata", produces = "application/json") // define type of data using produce

	// define function --> findAllData
	// should be return a list. generic type is used by list reason --> should
	// return supplierpayment data
	public List<SupplierPayment> findAllData() {
		// check loged user authorization
		// searching who are logged to the module
		Authentication auth = SecurityContextHolder.getContext().getAuthentication();
		Privilage userPrivilage = userPrivilageController.getPrivilageByUserPrivilage(auth.getName(), "supplier_payment");
		if (userPrivilage.getPrivi_select()) {
			return supplierPaymentDao.findAll();
		} else {
			return new ArrayList<>(); // not permission. so, pass empty array
		}

	}

	
	// request post mapping for insert supplierpayment data [url ---> /supplierpayment/insert]
	@PostMapping(value = "/supplierpayment/insert") // SupplierPayment - Entity , supplierPayment - js object
	public String saveSupplierPaymentData(@RequestBody SupplierPayment supplierPayment) { // send with the data object (object come from
															// frontend to backend) via post. this object
															// can access using @RequestBody
		// supplierpayment is the object (frontend), so type should SupplierPayment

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
		// add privilage to supplierpayment module
		Privilage userPrivilage = userPrivilageController.getPrivilageByUserPrivilage(auth.getName(), "supplier_payment");
		if (userPrivilage.getPrivi_insert()) {

			// duplicate check
			// create supplierpayment object
			

			// object is saved directly
			// try catch should write dueto access with database
			try {
				// 1 save operator
				// what are the set from backend (set auto added data) -- auto added danne
				// required nisa
				supplierPayment.setAdded_datetime(LocalDateTime.now()); // getting current date time
				supplierPayment.setAdded_user(logedUser.getId()); // id of logged user to the system. this id come from db
				supplierPayment.setPaymentdetailsno(supplierPaymentDao.getNextSupplierPaymentNo()); // getNextSupplierPaymentNo has been defined under SupplierPaymentDao.
															// reason - auto increment next NextSupplierPaymentNo in db

				// save operator
				supplierPaymentDao.save(supplierPayment);



				
				return "OK";
			} catch (Exception e) {
				return "Save not completed :" + e.getMessage(); // exception.getMessage -- get the error message what is
																// resaon to can't save
			}

		} else {
			return "Save not completed : You haven't Privilage";
		}
	}


}
