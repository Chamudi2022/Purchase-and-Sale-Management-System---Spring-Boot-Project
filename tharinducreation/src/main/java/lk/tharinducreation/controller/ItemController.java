package lk.tharinducreation.controller;

import java.time.LocalDateTime;
import java.util.ArrayList;
import java.util.List;

import org.springframework.beans.factory.annotation.Autowired;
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

import lk.tharinducreation.dao.ItemDao;
import lk.tharinducreation.dao.ItemStatusDao;
import lk.tharinducreation.dao.UserDao;
import lk.tharinducreation.entity.Item;
import lk.tharinducreation.entity.Privilage;
import lk.tharinducreation.entity.User;

// due to run mappping  -- implement karana mapping siyalla servelet container ekata add we
@RestController // need to run mappings
public class ItemController {

	// taking information of Item and return to backend

	// request mapping for load item UI [url ---> /item]
	@RequestMapping(value = "/item")
	// mapping function
	// ModelAndView ----- return html
	public ModelAndView loadItemUI() {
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
		ModelAndView itemUI = new ModelAndView();
		// add UI
		itemUI.setViewName("item.html");
		itemUI.addObject("loggedusername", auth.getName()); // name of the data model , value --- getting name of
															// the logged user.
		itemUI.addObject("loggeduserphoto", logedUser.getUser_photo()); // --- getting photo of the logged user.
		itemUI.addObject("title", "Tharindu Creation : Item Management"); // pass the tiltle from backend to
																			// frontend
		return itemUI;
	}

	// creating an instance privilageDao reason --> returning data using dao.
	@Autowired
	private ItemDao itemDao; // generate instance

	@Autowired
	private UserPrivilageController userPrivilageController;

	@Autowired
	private UserDao userDao;

	@Autowired
	private ItemStatusDao itemStatusDao;

	// taking information of privilage and return to backend

	// request mapping for get item all data [url ---> /item/alldata this
	// url is used for purpose of testing]
	@GetMapping(value = "/item/alldata", produces = "application/json") // define type of data using produce

	// define function --> findAllData
	// should be return a list. generic type is used by list reason --> should
	// return item data
	public List<Item> findAllData() {
		// check loged user authorization
		// searching who are logged to the module
		Authentication auth = SecurityContextHolder.getContext().getAuthentication();
		Privilage userPrivilage = userPrivilageController.getPrivilageByUserPrivilage(auth.getName(), "item");
		if (userPrivilage.getPrivi_select()) {
			return itemDao.findAll();
		} else {
			return new ArrayList<>(); // not permission. so, pass empty array
		}

	}

	// request mapping for get object [url ---> /item/getbyid?id=
	// /item/getbyid?id=&name= ]
	// url is used for purpose of testing]
	@GetMapping(value = "/item/getbyid", params = { "id" }, produces = "application/json") // define type of data using
																							// produce
	public Item getItemById(@RequestParam("id") Integer id) {
		// check loged user authorization
		// searching who are logged to the module
		Authentication auth = SecurityContextHolder.getContext().getAuthentication();
		Privilage userPrivilage = userPrivilageController.getPrivilageByUserPrivilage(auth.getName(), "item");
		if (userPrivilage.getPrivi_update()) {
			return itemDao.getReferenceById(id);
		} else {
			return new Item(); // not permissin. so, pass empty array
			// return wenne item object ekak
		}
	}

	// request mapping for get object [url ---> /item/listwithoutsupply?supplierid= ]
	// url is used for purpose of testing]
	@GetMapping(value = "/item/listwithoutsupply", params = { "supplierid" }, produces = "application/json") // define
																												// type
																												// of
																												// data
																												// using
																												// produce
	public List<Item> getItemListWithoutSupplyById(@RequestParam("supplierid") Integer supplierid) {
		// check loged user authorization
		// searching who are logged to the module
		Authentication auth = SecurityContextHolder.getContext().getAuthentication();
		Privilage userPrivilage = userPrivilageController.getPrivilageByUserPrivilage(auth.getName(), "supplier");
		if (userPrivilage.getPrivi_select()) {
			return itemDao.getListWithoutSupply(supplierid);
		} else {
			return new ArrayList<>(); // not permissin. so, pass empty array
			// return wenne item object ekak
		}
	}

	// request mapping for get list [url ---> /item/list ]
	// url is used for purpose of testing]
	@GetMapping(value = "/item/list", produces = "application/json") // define type of data using produce
	public List<Item> getItemList() {
		// check loged user authorization
		// searching who are logged to the module
		Authentication auth = SecurityContextHolder.getContext().getAuthentication();
		Privilage userPrivilage = userPrivilageController.getPrivilageByUserPrivilage(auth.getName(), "supplier");
		if (userPrivilage.getPrivi_select()) {
			return itemDao.getItemList();
		} else {
			return new ArrayList<>(); // not permissin. so, pass empty array
			// return wenne item object ekak
		}
	}

	// request mapping for get object [url ---> /item/listwithsupply/{supplierid} ]
	// url is used for purpose of testing]
	// this is a path param -- /item/listwithsupply/{supplierid}
	@GetMapping(value = "/item/listwithsupply/{supplierid}", produces = "application/json") // define type of data using
																							// produce
	public List<Item> getItemListWithSupplyById(@PathVariable("supplierid") Integer supplierid) {
		// check loged user authorization
		// searching who are logged to the module
		Authentication auth = SecurityContextHolder.getContext().getAuthentication();
		Privilage userPrivilage = userPrivilageController.getPrivilageByUserPrivilage(auth.getName(), "supplier");
		if (userPrivilage.getPrivi_select()) {
			return itemDao.getListWithSupply(supplierid);
		} else {
			return new ArrayList<>(); // not permission. so, pass empty array
			// return wenne item object ekak
		}
	}

	// request mapping for get object [url ---> /item/getItemListByCustomerOrder/{customerorderid} ]
	// url is used for purpose of testing]
	// this is a path param -- /item/getItemListByCustomerOrder/{customerorderid}
	// @GetMapping(value = "/item/getItemListByCustomerOrder/{supplierid}", produces = "application/json") // define type of data using
	// 																						// produce
	// public List<Item>getItemListByCustomerOrder(@PathVariable("customerorderid") Integer customerorderid) {
	// 	// check loged user authorization
	// 	// searching who are logged to the module
	// 	Authentication auth = SecurityContextHolder.getContext().getAuthentication();
	// 	Privilage userPrivilage = userPrivilageController.getPrivilageByUserPrivilage(auth.getName(), "supplier");
	// 	if (userPrivilage.getPrivi_select()) {
	// 		return itemDao.getListWithSupply(customerorderid);
	// 	} else {
	// 		return new ArrayList<>(); // not permission. so, pass empty array
	// 		// return wenne item object ekak
	// 	}
	// }

	// request post mapping for insert item data [url ---> /item/insert]
	@PostMapping(value = "/item/insert") // Item - Entity , item - js object
	public String saveItemData(@RequestBody Item item) { // send with the data object (object come from
															// frontend to backend) via post. this object
															// can access using @RequestBody
		// item is the object (frontend), so type should Item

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
		// add privilage to item module
		Privilage userPrivilage = userPrivilageController.getPrivilageByUserPrivilage(auth.getName(), "item");
		if (userPrivilage.getPrivi_insert()) {

			// duplicate check
			// create Employee object
			Item extItemByItemFullName = itemDao.getByItemFullName(item.getItemfullname()); // getByNic should be
																							// defined under
			// ItemDao
			// this record has been saved in db
			if (extItemByItemFullName != null) {
				// return "Save Not Completed : Item Full Name is already exist...!";
				return "Save Not Completed : Enterd Item Full Name " + item.getItemfullname()
						+ " Value is already existed...!";
			}

			// object is saved directly
			// try catch should write dueto access with database
			try {
				// 1 save operator
				// what are the set from backend (set auto added data) -- auto added danne
				// required nisa
				item.setAdded_datetime(LocalDateTime.now()); // getting current date time
				item.setAdded_user(logedUser.getId()); // id of logged user to the system. this id come from db
				item.setItemno(itemDao.getNextItemNo()); // getNextItemNo has been defined under itemDao.
															// reason - auto increment next itemno in db
				// save operator
				itemDao.save(item);

				return "OK";
			} catch (Exception e) {
				return "Save not completed :" + e.getMessage(); // exception.getMessage -- get the error message what is
																// resaon to can't save
			}

		} else {
			return "Save not completed : You haven't Privilage";
		}
	}

	// item record is deleted. this means status is change to removed
	@DeleteMapping(value = "/item/delete")
	public String deleteItem(@RequestBody Item item) { // send with the data object (object come from
		// frontend to backend) via post. object has
		// primary key. this object can access using
		// @RequestBody
		// item is the object (frontend), so type should item

		// check loged user authorization
		// searching who are logged to the module
		Authentication auth = SecurityContextHolder.getContext().getAuthentication();
		// logged user object
		User logedUser = userDao.getByUsername(auth.getName());
		// add privilage to item module
		Privilage userPrivilage = userPrivilageController.getPrivilageByUserPrivilage(auth.getName(), "item");
		if (userPrivilage.getPrivi_delete()) {
			// check ext
			if (item.getId() == null) {
				return "Delete Not Completed : Item isn't exist...!";
			}

			// An ID is sent from the frontend. But the db doesn't have that id
			Item extItemById = itemDao.getReferenceById(item.getId()); // getReferenceById is a
																		// function,
																		// auto generated to primary
																		// key. so
																		// aren't create function

			if (extItemById == null) {
				return "Delete Not Completed : Item isn't exist...!";
			}

			// object is saved directly
			// try catch should write dueto access with database
			try {
				// 1 delete operator
				// what are the set from backend (set auto added data) -- auto added danne
				// required nisa
				extItemById.setDeleted_datetime(LocalDateTime.now()); // getting current date time
				extItemById.setDeleted_user(logedUser.getId());

				// why use extItemById instead item only delete
				// if change records in item object, delete works with updated records. but
				// we only want to change status to removed. firstly check whether exisisting,
				// if exisisting changing item record and update.

				// change the status
				extItemById.setItemstatus_id(itemStatusDao.getReferenceById(3)); // requesting object of
																					// itemStatus. for
																					// get
																					// itemStatus so use
																					// itemStatusDao in
																					// itemController
				// getReferenceById can send value of primary key. so removed id is 3. it send

				// 2 delete operator
				// accsess data using dao
				itemDao.save(extItemById); // persists (saves or updates) the extItemById into the database.
				// extItemById save kirime hethuwa ---- frontend object eka save karanne naha.
				// reason is delete eka incorrect object ekak unoth eyien ena records change unu
				// ewa wenna puluwan. emanisa save karanna wenne update wela aapu eka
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

	// request put mapping for insert item data [url ---> /item/update]
	@PutMapping(value = "/item/update")
	public String updateItem(@RequestBody Item item) { // send with the data object (object come from
		// frontend to backend) via post. object has
		// primary key. this object can access using
		// @RequestBody
		// item is the object (frontend), so type should item

		// check loged user authorization
		// searching who are logged to the module
		Authentication auth = SecurityContextHolder.getContext().getAuthentication();
		// logged user object
		User logedUser = userDao.getByUsername(auth.getName());
		// add privilage to item module
		Privilage userPrivilage = userPrivilageController.getPrivilageByUserPrivilage(auth.getName(), "item");
		if (userPrivilage.getPrivi_update()) {

			// check existing
			Item extItem = itemDao.getReferenceById(item.getId());
			if (extItem == null) {
				return "User Delete not completed : User haven't exisist";
			}

			// duplicate check

			// object is saved directly
			// try catch should write dueto access with database

			try {
				// user.setPassword(bCryptPasswordEncoder.encode(user.getPassword()));
				item.setUpdated_datetime(LocalDateTime.now()); // getting current date time
				item.setUpdated_user(logedUser.getId());
				itemDao.save(item); // persists (saves or updates) the user object into the database.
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


	// // request post mapping for insert item data [url ---> /item/insert]
	// @PostMapping(value = "/addnewstatus/insert") // Item - Entity , item - js object
	// public String saveAddNewStatusData(@RequestBody Item item) { // send with the data object (object come from
	// 														// frontend to backend) via post. this object
	// 														// can access using @RequestBody
	// 	// item is the object (frontend), so type should Item

	// 	// check loged user authorization
	// 	// carraying a authentication object using SecurityContextHolder , requesting
	// 	// the context using getContext(), meet authentication object using
	// 	// getAuthentication()
	// 	// security details write in security file. this details are added to
	// 	// SecurityContextHolder
	// 	Authentication auth = SecurityContextHolder.getContext().getAuthentication();
	// 	// near auth -- all details of logged user

	// 	// logged user object
	// 	User logedUser = userDao.getByUsername(auth.getName());
	// 	// add privilage to item module
	// 	Privilage userPrivilage = userPrivilageController.getPrivilageByUserPrivilage(auth.getName(), "item");
	// 	if (userPrivilage.getPrivi_insert()) {

	// 		// duplicate check
	// 		// create Employee object
	// 		Item extItemByItemFullName = itemDao.getByName(item.get()); // getByNic should be
	// 																						// defined under
	// 		// ItemDao
	// 		// this record has been saved in db
	// 		if (extItemByItemFullName != null) {
	// 			// return "Save Not Completed : Item Full Name is already exist...!";
	// 			return "Save Not Completed : Enterd Status " + item.getItemfullname()
	// 					+ " Value is already existed...!";
	// 		}

	// 		// object is saved directly
	// 		// try catch should write dueto access with database
	// 		try {
				
	// 			// save operator
	// 			itemDao.save(item);

	// 			return "OK";
	// 		} catch (Exception e) {
	// 			return "Save not completed :" + e.getMessage(); // exception.getMessage -- get the error message what is
	// 															// resaon to can't save
	// 		}

	// 	} else {
	// 		return "Save not completed : You haven't Privilage";
	// 	}
	// }


	// request mapping for get object [url ---> /item/listwithoutsupply?supplierid= ]
	// url is used for purpose of testing]
	// @GetMapping(value = "/item/listwithoutsupply", params = { "supplierid" }, produces = "application/json") // define
																												// type
																												// of
																												// data
																												// using
																												// produce

	// public List<Item>getItemWithPurchaseOrder (@RequestParam("customerorderid") Integer customerorderid) {
	// 	// check loged user authorization
	// 	// searching who are logged to the module
	// 	Authentication auth = SecurityContextHolder.getContext().getAuthentication();
	// 	Privilage userPrivilage = userPrivilageController.getPrivilageByUserPrivilage(auth.getName(), "customerorder");
	// 	if (userPrivilage.getPrivi_select()) {
	// 		return itemDao.getListWithoutSupply(customerorderid);
	// 	} else {
	// 		return new ArrayList<>(); // not permissin. so, pass empty array
	// 		// return wenne item object ekak
	// 	}
	// }

}
