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

import lk.tharinducreation.dao.CustomerInvoiceDao;
import lk.tharinducreation.dao.CustomerPaymentDao;
import lk.tharinducreation.dao.UserDao;
import lk.tharinducreation.entity.CustomerInvoice;
import lk.tharinducreation.entity.CustomerPayment;
import lk.tharinducreation.entity.CustomerinvoiceHasItem;
import lk.tharinducreation.entity.Privilage;
import lk.tharinducreation.entity.User;

// due to run mappping  -- implement karana mapping siyalla servelet container ekata add we
@RestController // need to run mappings
public class CustomerPaymentController {


	// taking information of CustomerPayment and return to backend

	// request mapping for load customerpayment UI [url ---> /customerpayment]
	@RequestMapping(value = "/customerpayment")
	// mapping function
	// ModelAndView ----- return html
	public ModelAndView loadCustomerPaymentUI() {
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
		ModelAndView customerpaymentUI = new ModelAndView();
		// add UI
		customerpaymentUI.setViewName("customerpayment.html");
		customerpaymentUI.addObject("loggedusername", auth.getName()); // name of the data model , value --- getting name of
															// the logged user.
		customerpaymentUI.addObject("loggeduserphoto", logedUser.getUser_photo()); // --- getting photo of the logged user.
		customerpaymentUI.addObject("title", "Tharindu Creation : Customer Payment Management"); // pass the tiltle from backend to
																			// frontend
		return customerpaymentUI;
	}

	// creating an instance customerPaymentDao reason --> returning data using dao.
	@Autowired
	private CustomerPaymentDao customerPaymentDao; // generate instance
	@Autowired
	private CustomerInvoiceDao cunstomerInvoiceDao; // generate instance

	@Autowired
	private UserPrivilageController userPrivilageController;

	@Autowired
	private UserDao userDao;

	// taking information of privilage and return to backend

	// request mapping for get item all data [url ---> /customerpayment/alldata this
	// url is used for purpose of testing]
	@GetMapping(value = "/customerpayment/alldata", produces = "application/json") // define type of data using produce

	// define function --> findAllData
	// should be return a list. generic type is used by list reason --> should
	// return customerpayment data
	public List<CustomerPayment> findAllData() {
		// check loged user authorization
		// searching who are logged to the module
		Authentication auth = SecurityContextHolder.getContext().getAuthentication();
		Privilage userPrivilage = userPrivilageController.getPrivilageByUserPrivilage(auth.getName(), "customer_payment");
		if (userPrivilage.getPrivi_select()) {
			return customerPaymentDao.findAll();
		} else {
			return new ArrayList<>(); // not permission. so, pass empty array
		}

	}

	
	// request post mapping for insert customerpayment data [url ---> /customerpayment/insert]
	@PostMapping(value = "/customerpayment/insert") // CustomerPayment - Entity , customerPayment - js object
	public String saveCustomerPaymentData(@RequestBody CustomerPayment customerPayment) { // send with the data object (object come from
															// frontend to backend) via post. this object
															// can access using @RequestBody
		// customerPayment is the object (frontend), so type should CustomerPayment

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
		// add privilage to customerPayment module
		Privilage userPrivilage = userPrivilageController.getPrivilageByUserPrivilage(auth.getName(), "customer_payment");
		if (userPrivilage.getPrivi_insert()) {

			// duplicate check
			// create customerpayment object
			

			// object is saved directly
			// try catch should write dueto access with database
			try {
				// 1 save operator
				// what are the set from backend (set auto added data) -- auto added danne
				// required nisa
				customerPayment.setAdded_datetime(LocalDateTime.now()); // getting current date time
				customerPayment.setAdded_user(logedUser.getId()); // id of logged user to the system. this id come from db
				customerPayment.setCustomerpaymentno(customerPaymentDao.getNextCustomerPaymentNo()); // getNextCustomerPaymentNo has been defined under CustomerPaymentDao.
															// reason - auto increment next NextCustomerPaymentNo in db
				// save operator
				customerPaymentDao.save(customerPayment);

				// need to update customer invpice status and paidamount
				CustomerInvoice invoice = cunstomerInvoiceDao.getReferenceById(customerPayment.getCustomerinvoice_id().getId());
				invoice.setPaidamount(invoice.getPaidamount().add(customerPayment.getPaidamount()));
				//chnage status
                

				for (CustomerinvoiceHasItem cihi : invoice.getCustomerinvoiceHasItemList()) {
					cihi.setCustomerinvoice_id(invoice);
				}
				cunstomerInvoiceDao.save(invoice);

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
