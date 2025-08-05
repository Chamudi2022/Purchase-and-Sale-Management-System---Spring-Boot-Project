package lk.tharinducreation.controller;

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
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.PutMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.RestController;
import org.springframework.web.servlet.ModelAndView;

import lk.tharinducreation.dao.SupplierDao;
import lk.tharinducreation.dao.SupplierStatusDao;
import lk.tharinducreation.dao.UserDao;
import lk.tharinducreation.entity.Privilage;
import lk.tharinducreation.entity.Supplier;
import lk.tharinducreation.entity.User;

// due to run mappping  -- implement karana mapping siyalla servelet container ekata add we
@RestController // need to run mappings
public class SupplierController {

    // creating an instance SupplierDao reason --> returning data using dao.

	// but dao is a interface. so can't implement instance. can implement an
	// instance @Autowired

	// creating an instance SupplierDao reason --> returning data using dao.

    @Autowired // generate instance
	private SupplierDao supplierDao;

	@Autowired // generate instance
	private SupplierStatusDao supplierStatusDao;

	@Autowired // generate instance
	private UserDao userDao;

    @Autowired
	private UserPrivilageController userPrivilageController;

    // request mapping for load supplier UI [url ---> /supplier]
	@RequestMapping(value = "/supplier")
	// mapping function
	// ModelAndView ----- return html
	public ModelAndView loadSupplierUI() {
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
		ModelAndView supplierUI = new ModelAndView();
		// add UI
		supplierUI.setViewName("supplier.html");
		supplierUI.addObject("loggedusername", auth.getName()); // name of the data model , value --- getting name of
																// the logged user.
	    supplierUI.addObject("loggeduserphoto", logedUser.getUser_photo()); // --- getting photo of the logged user.
        supplierUI.addObject("title", "Tharindu Creation : Supplier Management"); // pass the tiltle from backend to
																					// frontend
		return supplierUI;
	}

    // request mapping for get supplier all data [url ---> /supplier/alldata this
	// url is used for purpose of testing]
	@GetMapping(value = "/supplier/alldata", produces = "application/json") // define type of data using produce

	// define function --> findAllData
	// should be return a list. generic type is used by list reason --> should
	// return Supplier data
	public List<Supplier> findAllData() {
		// check loged user authorization
		// searching who are logged to the module
		Authentication auth = SecurityContextHolder.getContext().getAuthentication();
		Privilage userPrivilage = userPrivilageController.getPrivilageByUserPrivilage(auth.getName(), "supplier");
		if (userPrivilage.getPrivi_select()) {
			return supplierDao.findAll(Sort.by(Direction.DESC, "id")); // ordering the table desending order using
																		// primary
																		// key after data comes by findAll
			// supplierDao.java is inherited JpaRepository. So then can used findAll() here
		} else {
			return new ArrayList<>(); // not permissin. so, pass empty array
		}

	}

    //price request module eke thiyena item drop down eke item ekak select karama ema item eka supply karana suppliers la supplier drop down eke auto display wiya yuthui

	// request mapping for get object [url --->  /supplier/getbyid?id=       /supplier/getbyid?id=&name= ]
	// url is used for purpose of testing]
	@GetMapping(value = "/supplier/getbyid" , params = {"id"} , produces = "application/json") // define type of data using produce
	public Supplier getItemById (@RequestParam("id") Integer id){
                  // check loged user authorization
		// searching who are logged to the module
		Authentication auth = SecurityContextHolder.getContext().getAuthentication();
		Privilage userPrivilage = userPrivilageController.getPrivilageByUserPrivilage(auth.getName(), "supplier");
		if (userPrivilage.getPrivi_update()) {
			return supplierDao.getReferenceById(id);
		} else {
			return new Supplier(); // not permissin. so, pass empty array
			//return wenne supplier object ekak
		}
	}

	// request mapping for get object [url ---> /supplier/listwithitem/{itemid} ]
	// url is used for purpose of testing]
	//this is a path param -- /item/listwithitem/{itemid}
	@GetMapping(value = "/supplier/listwithitem/{itemid}", produces = "application/json") // define type of data using produce
	public List<Supplier> getItemListWithItemById (@PathVariable("itemid") Integer itemid){
                  // check loged user authorization
		// searching who are logged to the module
		Authentication auth = SecurityContextHolder.getContext().getAuthentication();
		Privilage userPrivilage = userPrivilageController.getPrivilageByUserPrivilage(auth.getName(), "item");
		if (userPrivilage.getPrivi_select()) {
			return supplierDao.getListWithItem(itemid);
		} else {
			return new ArrayList<>(); // not permission. so, pass empty array
			//return wenne item object ekak
		}
	}
    
    // request post mapping for insert supplier data [url ---> /supplier/insert]
	@PostMapping(value = "/supplier/insert") // Supplier - Entity , supplier - js object
	public String saveSupplierData(@RequestBody Supplier supplier) { // send with the data object (object come from
																		// frontend to backend) via post. this object
																		// can access using @RequestBody
		// supplier is the object (frontend), so type should Supplier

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
		Privilage userPrivilage = userPrivilageController.getPrivilageByUserPrivilage(auth.getName(), "supplier");
		if (userPrivilage.getPrivi_insert()) {
			// duplicate check
			// -db eke unique damma. eyin return karana exception eke thiyena message eka
			// redable naha. client ta therenne naha. mema errors manually change karanna
			// oni userta therena widiyata.

			// when pass the object of supplier from frontend to backend, this object has
			// unique value. ex- mobileno,nic,email. so, unique values can't insert to db.
			// error is occured. this can't understant to client.

			// checking if the unique values ​​sent from the front to the back are in the
			// db, if exisist show a error message to frontend

			
			// create Supplier object
			Supplier extSupplierByEmail = supplierDao.getByEmail(supplier.getEmail()); // getByEmail should be defined
																						// under
																						// SupplierDao
			// this record has been saved in db
			if (extSupplierByEmail != null) {
				return "Save Not Completed : Enterd Email " + supplier.getEmail() + " Value is already existed...!";
			}

			Supplier extSupplierByMobileNo = supplierDao.getByMobileNo(supplier.getMobileno()); // getByMobileNo should
																								// be
																								// defined under
																								// SupplierDao
			// this record has been saved in db
			if (extSupplierByMobileNo != null) {
				return "Save Not Completed : Enterd Mobile No " + supplier.getMobileno()
						+ " Value is already existed...!";
			}

			// object is saved directly
			// try catch should write dueto access with database
			try {
				// 1 save operator
				// what are the set from backend (set auto added data) -- auto added danne
				// required nisa
				supplier.setAdded_datetime(LocalDateTime.now()); // getting current date time
				supplier.setAdded_user(logedUser.getId()); // id of logged user to the system. this id come from db
				supplier.setSupplierno(supplierDao.getNextSupplierNo()); // getNextSupplierNo has been defined under supplierDao.
																	// reason - auto increment next supplierno in db

				// 2 save operator
				// accsess data using dao
				supplierDao.save(supplier); // Supplier is the entity. persists (saves or updates) the customer object into the database.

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

		// supplier record is deleted. this means status is change to removed
	@DeleteMapping(value = "/supplier/delete")
	public String deleteSupplier(@RequestBody Supplier supplier) { // send with the data object (object come from
																	// frontend to backend) via post. object has primary
																	// key. this object can access using @RequestBody
		// supplier is the object (frontend), so type should Supplier

		// check loged user authorization -- if someone try to delete data unauthorized
		// supplier is the object (frontend), so type should Supplier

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
		// add privilage to supplier module
		Privilage userPrivilage = userPrivilageController.getPrivilageByUserPrivilage(auth.getName(), "supplier");
		if (userPrivilage.getPrivi_delete()) {
            //check ext
			if (supplier.getId() == null) {
				return "Delete Not Completed : Supplier isn't exist...!";
			}

			// An ID is sent from the frontend. But the db doesn't have that id
			Supplier extSupplierById = supplierDao.getReferenceById(supplier.getId()); // getReferenceById is a
																						// function,
																						// auto generated to primary
																						// key. so
																						// aren't create function

			if ( extSupplierById== null) {
				return "Delete Not Completed : Supplier isn't exist...!";
			}

			// object is saved directly
			// try catch should write dueto access with database
			try {
				// 1 save operator
				// what are the set from backend (set auto added data) -- auto added danne
				// required nisa
				supplier.setDeleted_datetime(LocalDateTime.now()); // getting current date time
				supplier.setDeleted_user(logedUser.getId()); // id of logged user to the system. this id come from db

				// why use extSupplierById instead supplier only delete
				// if change records in supplier object, delete works with updated records. but
				// we only want to change status to removed. firstly check whether exisisting,
				// if exisisting changing supplier record and update.

				// change the status
				extSupplierById.setSupplierstatus_id(supplierStatusDao.getReferenceById(3)); // requesting object of
																								// SupplierStatus. for
																								// get
																								// SupplierStatus so use
																								// SupplierStatusDao in
																								// SupplierController
				// getReferenceById can send value of primary key. so removed id is 3. it send

				// 2 delete operator
				// accsess data using dao
				supplierDao.save(extSupplierById); // supplier is the entity
				// save wala wenne update wimak. supplier is object. it has pk
				// supplierDao.delete(supplier); record ekak db eken delete kirima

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

	// request put mapping for update supplier data [url ---> /supplier/update]
	@PutMapping(value = "/supplier/update")
	public String updateSupplierData(@RequestBody Supplier supplier) { // send with the data object (object come from
																		// frontend to backend) via post. object has
																		// primary key. this object can access using
																		// @RequestBody
		// supplier is the object (frontend), so type should Supplier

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
		// add privilage to supplier module
		Privilage userPrivilage = userPrivilageController.getPrivilageByUserPrivilage(auth.getName(), "supplier");
		if (userPrivilage.getPrivi_update()) {
              //check ext
			if (supplier.getId() == null) {
				return "Update Not Completed : Supplier isn't exist...!";
			}

			// An ID is sent from the frontend. But the db doesn't have that id
			Supplier extById = supplierDao.getReferenceById(supplier.getId()); // getReferenceById is a function, auto
																				// generated to primary key. so aren't
																				// create function

			if (extById == null) {
				return "Update Not Completed : Supplier isn't exist...!";
			}

			// duplicate check -db eke unique damma. eyin return karana exception eke
			// thiyena message eka redable naha. client ta therenne naha. mema errors
			// manually change karanna oni userta therena widiyata

			// when pass the object of supplier from frontend to backend, this object has
			// unique value. ex- mobileno,nic,email. so, unique values can't insert to db.
			// error is occured. this can't understant to client.

			// checking if the unique values ​​sent from the front to the back are in the
			// db, if exisist show a error message to frontend


			Supplier extSupplierByEmail = supplierDao.getByEmail(supplier.getEmail()); // getByEmail should be defined
																						// under
																						// SupplierDao
			// this record has been saved in db && checking whether same changed record and
			// exisisting record
			if (extSupplierByEmail != null && extSupplierByEmail.getId() != supplier.getId()) {
				return "Update Not Completed : Enterd Email " + supplier.getEmail() + " Value is already existed...!";
			}

			// create Supplier object
			Supplier extSupplierByMobileNo = supplierDao.getByMobileNo(supplier.getMobileno()); // getByMobileNo should
																								// be
																								// defined under
																								// SupplierDao
			// this record has been saved in db && checking whether same changed record and
			// exisisting record
			if (extSupplierByMobileNo != null && extSupplierByMobileNo.getId() != supplier.getId()) {
				return "Update Not Completed : Enterd Mobile No " + supplier.getMobileno()
						+ " Value is already existed...!";
			}

			// object is saved directly
			// try catch should write dueto access with database
			try {
				// 1 save operator
				// what are the set from backend (set auto added data) -- auto added danne
				// required nisa
				supplier.setUpdated_datetime(LocalDateTime.now()); // getting current date time
				supplier.setUpdated_user(logedUser.getId()); 

				// 2 delete operator
				// accsess data using dao
				supplierDao.save(supplier); // supplier is the entity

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
