package lk.tharinducreation.controller;

import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.RestController;
import org.springframework.web.servlet.ModelAndView;

import lk.tharinducreation.dao.*;
import lk.tharinducreation.entity.SampleTest;
import lk.tharinducreation.entity.User;

import java.util.List;

import org.springframework.beans.factory.annotation.Autowired;

import org.springframework.security.core.Authentication;
import org.springframework.security.core.context.SecurityContextHolder;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;



// due to run mappping  -- implement karana mapping siyalla servelet container ekata add we
@RestController // need to run mappings
public class SampleTestController {

    private final SampleTestDao sampleTestDao;

	 @Autowired // generate instance
	private UserDao userDao;

    SampleTestController(SampleTestDao sampleTestDao) {
        this.sampleTestDao = sampleTestDao;
    }

	// taking information of Employee and return to backend

	// request mapping for load employee UI [url ---> /employee]
	@RequestMapping(value = "/sampletest")
	// mapping function
	// ModelAndView ----- return html
	public ModelAndView sampleTestUI() {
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
		ModelAndView sampleTestUI = new ModelAndView();
		// add UI
		sampleTestUI.setViewName("sampletest.html");
		sampleTestUI.addObject("loggedusername", auth.getName()); // name of the data model , value --- getting name of
																// the logged user.
	    sampleTestUI.addObject("loggeduserphoto", logedUser.getUser_photo()); // --- getting photo of the logged user.
		sampleTestUI.addObject("title", "Tharindu Creation : Sample Test Management"); // pass the tiltle from backend to
																					// frontend
		return sampleTestUI;
	}

	


// request mapping for get sampletest all data [url ---> /sampletest/alldata this
	// url is used for putpose of testing]
	@GetMapping(value = "/sampletest/alldata",produces = "application/json")  // define type of data using  produce
		public List<SampleTest>findAllData(){
              return sampleTestDao.findAll();
		}																				
		
	
	

	// request mapping for get sampletest all data [url ---> /sampletest/bytypecategory?type=&category 
	// this url is used for putpose of testing]
	@GetMapping(value = "/sampletest/bytypecategory",params = {"type","category"} ,produces = "application/json")  // define type of data using  produce

	//enne list ekaknam List daanawa, object ekak nam e widiyata balala daanna
		public List<SampleTest>getByTypeCategoryRP(@RequestParam("type") Integer type, @RequestParam("category") Integer category){  //value eka String da Interge da balnna. pk or number nam Integer enne
              return sampleTestDao.getByTypeCategory(type,category);//pass parameters here
		}																				
		
	

		// request mapping for get sampletest all data [url ---> /sampletest/bytypecategory/{type}/{category} 
	// this url is used for putpose of testing]
	//params remove wenla path ekata curly brackect walin add wenawa
	@GetMapping(value = "/sampletest/bytypecategory/{type}/{category}" ,produces = "application/json")  // define type of data using  produce

	//enne list ekaknam List daanawa, object ekak nam e widiyata balala daanna
		public List<SampleTest>getByTypeCategoryPV(@PathVariable("type") Integer type, @RequestParam("category") Integer category){  //value eka String da Interge da balnna. pk or number nam Integer enne
              return sampleTestDao.getByTypeCategory(type,category);//pass parameters here
		}																				
		
	}

