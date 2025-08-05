package lk.tharinducreation.controller;

import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.RestController;
import org.springframework.web.servlet.ModelAndView;

import lk.tharinducreation.dao.PriceRequestStatusDao;
import lk.tharinducreation.dao.PricerequestDao;
import lk.tharinducreation.dao.UserDao;
import lk.tharinducreation.entity.Pricerequest;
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
public class PriceRequestController {

	// creating an instance PricerequestDao reason --> returning data using dao.

	// but dao is a interface. so can't implement instance. can implement an
	// instance @Autowired

	// creating an instance PricerequestDao reason --> returning data using dao.

	@Autowired // generate instance
	private PricerequestDao pricerequestDao;

	@Autowired // generate instance
	private UserDao userDao;

	@Autowired // generate instance
	private PriceRequestStatusDao priceRequestStatusDao;

	@Autowired
	private UserPrivilageController userPrivilageController;

	// taking information of Pricerequest and return to backend

	// request mapping for load pricerequest UI [url ---> /pricerequest]
	@RequestMapping(value = "/pricerequest")
	// mapping function
	// ModelAndView ----- return html
	public ModelAndView loadPricerequestUI() {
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
		ModelAndView pricerequestUI = new ModelAndView();
		// add UI
		pricerequestUI.setViewName("pricerequest.html");
		pricerequestUI.addObject("loggedusername", auth.getName()); // name of the data model , value --- getting name
																	// of
		// the logged user.
		pricerequestUI.addObject("loggeduserphoto", logedUser.getUser_photo()); // --- getting photo of the logged user.
		pricerequestUI.addObject("title", "Tharindu Creation : Price Request Management"); // pass the tiltle from
																							// backend to
		// frontend
		return pricerequestUI;
	}

	// request mapping for get pricerequest all data [url ---> /pricerequest/alldata
	// this
	// url is used for putpose of testing]
	@GetMapping(value = "/pricerequest/alldata", produces = "application/json") // define type of data using produce

	// define function --> findAllData
	// should be return a list. generic type is used by list reason --> should
	// return Pricerequest data
	public List<Pricerequest> findAllData() {
		// check loged user authorization
		// searching who are logged to the module
		Authentication auth = SecurityContextHolder.getContext().getAuthentication();
		Privilage userPrivilage = userPrivilageController.getPrivilageByUserPrivilage(auth.getName(), "price_request");
		if (userPrivilage.getPrivi_select()) {
			return pricerequestDao.findAll(Sort.by(Direction.DESC, "id")); // ordering the table desending order using
																			// primary
																			// key after data comes by findAll
			// pricerequestDao.java is inherited JpaRepository. So then can used findAll()
			// here
		} else {
			return new ArrayList<>(); // not permissin. so, pass empty array
		}

	}

	// request mapping for get object [url ---> /pricerequest/getbyid?id=
	// /pricerequest/getbyid?id=&name= ]
	// url is used for purpose of testing]
	@GetMapping(value = "/pricerequest/getbyid", params = { "id" }, produces = "application/json") // define type of
																									// data using
																									// produce
	public Pricerequest getItemById(@RequestParam("id") Integer id) {
		// check loged user authorization
		// searching who are logged to the module
		Authentication auth = SecurityContextHolder.getContext().getAuthentication();
		Privilage userPrivilage = userPrivilageController.getPrivilageByUserPrivilage(auth.getName(), "price_request");
		if (userPrivilage.getPrivi_update()) {
			return pricerequestDao.getReferenceById(id);
		} else {
			return new Pricerequest(); // not permissin. so, pass empty array
			// return wenne item object ekak
		}
	}

	// request post mapping for insert pricerequest data [url --->
	// /pricerequest/insert]
	@PostMapping(value = "/pricerequest/insert") // Pricerequest - Entity , pricerequest - js object
	public String savePricerequestData(@RequestBody Pricerequest pricerequest) { // send with the data object (object
																					// come from
		// frontend to backend) via post. this object
		// can access using @RequestBody
		// pricerequest is the object (frontend), so type should Pricerequest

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
		// add privilage to pricerequest module
		Privilage userPrivilage = userPrivilageController.getPrivilageByUserPrivilage(auth.getName(), "price_request");
		if (userPrivilage.getPrivi_insert()) {
			// duplicate check
			// -db eke unique damma. eyin return karana exception eke thiyena message eka
			// redable naha. client ta therenne naha. mema errors manually change karanna
			// oni userta therena widiyata.

			// when pass the object of pricerequest from frontend to backend, this object
			// has
			// unique value. ex- mobileno,nic,email. so, unique values can't insert to db.
			// error is occured. this can't understant to client.

			// checking if the unique values ​​sent from the front to the back are in the
			// db, if exisist show a error message to frontend

			// object is saved directly
			// try catch should write dueto access with database
			try {
				// 1 save operator
				// what are the set from backend (set auto added data) -- auto added danne
				// required nisa
				pricerequest.setAdded_datetime(LocalDateTime.now()); // getting current date time
				pricerequest.setAdded_user(logedUser.getId()); // id of logged user to the system. this id come from db
				pricerequest.setPricerequestno(pricerequestDao.getNextPricerequestNo()); // getNextPricerequestNo has
																							// been defined under
																							// pricerequestDao.
				// reason - auto increment next pricerequestno in db

				// 2 save operator
				// accsess data using dao
				pricerequestDao.save(pricerequest); // pricerequest is the entity

				// 3 dependencies

				return "OK";
			} catch (Exception e) {
				return "Save not completed :" + e.getMessage(); // exception.getMessage -- get the error message what is
																// resaon to can't save
			}

		} else {
			return "Insert not completed : You haven't Privilage";
		}
	}

	// pricerequest record is deleted. this means status is change to removed
	@DeleteMapping(value = "/pricerequest/delete")
	public String deletePricerequest(@RequestBody Pricerequest pricerequest) { // send with the data object (object come
																				// from
		// frontend to backend) via post. object has primary
		// key. this object can access using @RequestBody
		// pricerequest is the object (frontend), so type should Pricerequest

		// check loged user authorization -- if someone try to delete data unauthorized
		// pricerequest is the object (frontend), so type should Pricerequest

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
		// add privilage to pricerequest module
		Privilage userPrivilage = userPrivilageController.getPrivilageByUserPrivilage(auth.getName(), "price_request");
		if (userPrivilage.getPrivi_delete()) {
			// check ext
			if (pricerequest.getId() == null) {
				return "Delete Not Completed : Price Request isn't exist...!";
			}

			// An ID is sent from the frontend. But the db doesn't have that id
			Pricerequest extPricerequestById = pricerequestDao.getReferenceById(pricerequest.getId()); // getReferenceById
																										// is a
			// function,
			// auto generated to primary
			// key. so
			// aren't create function

			if (extPricerequestById == null) {
				return "Delete Not Completed : Price Request Id isn't exist...!";
			}

			// object is saved directly
			// try catch should write dueto access with database
			try {
				// 1 save operator
				// what are the set from backend (set auto added data) -- auto added danne
				// required nisa
				pricerequest.setDeleted_datetime(LocalDateTime.now()); // getting current date time
				pricerequest.setDeleted_user(logedUser.getId()); // id of logged user to the system. this id come from
																	// db

				// why use extPricerequestById instead pricerequest only delete
				// if change records in pricerequest object, delete works with updated records.
				// but
				// we only want to change status to removed. firstly check whether exisisting,
				// if exisisting changing pricerequest record and update.

				// change the status
				extPricerequestById.setPricerequeststatus_id(priceRequestStatusDao.getReferenceById(4)); // requesting
																											// object of
				// PriceRequestStatus. for
				// get
				// PriceRequestStatus so use
				// PriceRequestStatusDao in
				// PriceRequestController
				// getReferenceById can send value of primary key. so removed id is 4. it send

				// 2 delete operator
				// accsess data using dao
				pricerequestDao.save(extPricerequestById); // pricerequest is the entity
				// save wala wenne update wimak. pricerequest is object. it has pk
				// pricerequestDao.delete(pricerequest); record ekak db eken delete kirima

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

	// request put mapping for update pricerequest data [url --->
	// /pricerequest/update]
	@PutMapping(value = "/pricerequest/update")
	public String updatePricerequestData(@RequestBody Pricerequest pricerequest) { // send with the data object (object
																					// come from
		// frontend to backend) via post. object has
		// primary key. this object can access using
		// @RequestBody
		// pricerequest is the object (frontend), so type should Pricerequest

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
		// add privilage to pricerequest module
		Privilage userPrivilage = userPrivilageController.getPrivilageByUserPrivilage(auth.getName(), "price_request");
		if (userPrivilage.getPrivi_update()) {
			// check ext
			if (pricerequest.getId() == null) {
				return "Update Not Completed : Price Request isn't exist...!";
			}

			// An ID is sent from the frontend. But the db doesn't have that id
			Pricerequest extById = pricerequestDao.getReferenceById(pricerequest.getId()); // getReferenceById is a
																							// function, auto
			// generated to primary key. so aren't
			// create function

			if (extById == null) {
				return "Update Not Completed : Price Request isn't exist...!";
			}

			// duplicate check -db eke unique damma. eyin return karana exception eke
			// thiyena message eka redable naha. client ta therenne naha. mema errors
			// manually change karanna oni userta therena widiyata

			// when pass the object of pricerequest from frontend to backend, this object
			// has
			// unique value. ex- mobileno,nic,email. so, unique values can't insert to db.
			// error is occured. this can't understant to client.

			// checking if the unique values ​​sent from the front to the back are in the
			// db, if exisist show a error message to frontend

			// object is saved directly
			// try catch should write dueto access with database
			try {
				// 1 save operator
				// what are the set from backend (set auto added data) -- auto added danne
				// required nisa
				pricerequest.setUpdated_datetime(LocalDateTime.now()); // getting current date time
				pricerequest.setUpdated_user(logedUser.getId());

				// 2 delete operator
				// accsess data using dao
				pricerequestDao.save(pricerequest); // pricerequest is the entity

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




// request mapping for get object [url ---> /pricerequest/getpricerequestbysupplier?supplierid= ]
	// url is used for purpose of testing]
	@GetMapping(value = "/pricerequest/getpricerequestbysupplier" , params = {"supplierid"} , produces = ("application/json")) // define type of data using produce
	public List<Pricerequest>getpricerequestbysupplier(@RequestParam("supplierid") Integer supplierid){
           // System.out.println(priceListDao.getPriceListBySupplierItem(supplierid ,itemid));
			return pricerequestDao.getpricerequestbysupplier(supplierid);
	}
}