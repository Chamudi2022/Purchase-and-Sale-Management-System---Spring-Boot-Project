package lk.tharinducreation.controller;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.security.core.Authentication;
import org.springframework.security.core.context.SecurityContextHolder;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;
import org.springframework.web.servlet.ModelAndView;

import lk.tharinducreation.dao.UserDao;

// due to run mappping  -- implement karana mapping siyalla servelet container ekata add we
@RestController // need to run mappings
public class ReportUiController {

    // creating an instance privilageDao reason --> returning data using dao.
    @Autowired  // generate instance
    private UserPrivilageController userPrivilageController;

	@Autowired
	private UserDao userDao;

    // taking information of reportone and return to backend

	// request mapping for load reportone UI [url ---> /reportone]
	@RequestMapping(value = "/reportone")
	// mapping function
	// ModelAndView ----- return html
	public ModelAndView loadReportOneUI() {
		// ModelAndView is a return type. so, creating function

		// carraying a authentication object using SecurityContextHolder , requesting
		// the context using getContext(), meet authentication object using
		// getAuthentication()
		// security details write in security file. this details are added to
		// SecurityContextHolder
		Authentication auth = SecurityContextHolder.getContext().getAuthentication();
		// near auth -- all details of logged user

		// create instance ModelAndView
		ModelAndView reportOneUI = new ModelAndView();
		// add UI
		reportOneUI.setViewName("purchasereport.html");
		reportOneUI.addObject("loggedusername", auth.getName()); // name of the data model , value --- getting name of
															// the logged user.
		reportOneUI.addObject("title", "Tharindu Creation : Purchase Report Management"); // pass the tiltle from backend to
																			// frontend
		return reportOneUI;
	}

	 // taking information of reportcustomerpayment and return to backend

	// request mapping for load reportone UI [url ---> /reportcustomerpayment]
	@RequestMapping(value = "/reportcustomerpayment")
	// mapping function
	// ModelAndView ----- return html
	public ModelAndView loadReportCustomerPaymentUI() {
		// ModelAndView is a return type. so, creating function

		// carraying a authentication object using SecurityContextHolder , requesting
		// the context using getContext(), meet authentication object using
		// getAuthentication()
		// security details write in security file. this details are added to
		// SecurityContextHolder
		Authentication auth = SecurityContextHolder.getContext().getAuthentication();
		// near auth -- all details of logged user

		// create instance ModelAndView
		ModelAndView reportCustomerPaymentUI = new ModelAndView();
		// add UI
		reportCustomerPaymentUI.setViewName("customerpayemntreport.html");
		reportCustomerPaymentUI.addObject("loggedusername", auth.getName()); // name of the data model , value --- getting name of
															// the logged user.
		reportCustomerPaymentUI.addObject("title", "Tharindu Creation : Customer Payment Report Management"); // pass the tiltle from backend to
																			// frontend
		return reportCustomerPaymentUI;
	}

	 // taking information of reportroq and return to backend

	// request mapping for load reportone UI [url ---> /reportroq]
	@RequestMapping(value = "/reportroq")
	// mapping function
	// ModelAndView ----- return html
	public ModelAndView loadReportRoqUI() {
		// ModelAndView is a return type. so, creating function

		// carraying a authentication object using SecurityContextHolder , requesting
		// the context using getContext(), meet authentication object using
		// getAuthentication()
		// security details write in security file. this details are added to
		// SecurityContextHolder
		Authentication auth = SecurityContextHolder.getContext().getAuthentication();
		// near auth -- all details of logged user

		// create instance ModelAndView
		ModelAndView reportRoqUI = new ModelAndView();
		// add UI
		reportRoqUI.setViewName("roqreport.html");
		reportRoqUI.addObject("loggedusername", auth.getName()); // name of the data model , value --- getting name of
															// the logged user.
		reportRoqUI.addObject("title", "Tharindu Creation : Roq Report Management"); // pass the tiltle from backend to
																			// frontend
		return reportRoqUI;
	}



}
