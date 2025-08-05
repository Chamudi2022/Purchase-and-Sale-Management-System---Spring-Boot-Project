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
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.PutMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.RestController;
import org.springframework.web.servlet.ModelAndView;

import lk.tharinducreation.dao.*;
import lk.tharinducreation.entity.PriceList;
import lk.tharinducreation.entity.Privilage;
import lk.tharinducreation.entity.User;

// due to run mappping  -- implement karana mapping siyalla servelet container ekata add we
@RestController // need to run mappings
public class PriceListController {

    
    // taking information of privilage and return to backend

    // request mapping for load pricelist UI [url ---> /pricelist]
    @GetMapping(value = "/pricelist")
    // mapping function
    // ModelAndView ----- return html
    public ModelAndView loadPricelistUI() {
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
        ModelAndView priceListUI = new ModelAndView();
        // add UI
        priceListUI.setViewName("pricelist.html");
        priceListUI.addObject("loggedusername", auth.getName()); // name of the data model , value --- getting name of
                                                                 // the logged user.
        priceListUI.addObject("loggeduserphoto", logedUser.getUser_photo()); // --- getting photo of the logged user.
        priceListUI.addObject("title", "Tharindu Creation : Price List Management"); // pass the title from backend to
                                                                                     // frontend
        return priceListUI;

    }

    // request mapping for get object [url ---> /pricelist/getpricelistbysupplieritem?supplierid=&itemid= ]
	// url is used for purpose of testing]
	@GetMapping(value = "/pricelist/getpricelistbysupplieritem" , params = {"supplierid" , "itemid"} , produces = "application/json") // define type of data using produce
	public List<PriceList> getPriceListBySupplierItem (@RequestParam("supplierid") Integer supplierid,@RequestParam("itemid") Integer itemid){
           // System.out.println(priceListDao.getPriceListBySupplierItem(supplierid ,itemid));
			return priceListDao.getPriceListBySupplierItem(supplierid ,itemid);
	}

    // creating an instance userDao reason --> returning data using dao.
    @Autowired
    private PriceListDao priceListDao; // generate instance

    @Autowired
    private UserPrivilageController userPrivilageController;

    @Autowired // generate instance
    private UserDao userDao;

    @Autowired // generate instance
    private PriceListStatusDao priceListStatusDao;

    // taking information of user and return to backend

    // request mapping for get pricelist all data [url ---> /pricelist/alldata this   
    // url is used for purpose of testing]
    @GetMapping(value = "/pricelist/alldata", produces = "application/json") // define type of data using produce

    // define function --> findAllData
    // should be return a list. generic type is used by list reason --> should
    // return pricelist data
    public List<PriceList> findAllData() {
        // check loged user authorization
        // searching who are logged to the module
        Authentication auth = SecurityContextHolder.getContext().getAuthentication();
        // add privilage to pricelist module
        Privilage userPrivilage = userPrivilageController.getPrivilageByUserPrivilage(auth.getName(), "price_list");
        if (userPrivilage.getPrivi_select()) {
            return priceListDao.findAll(Sort.by(Direction.DESC, "id")); // ordering the table desending order using
                                                                        // primary
            // key after data comes by findAll
            // userDao.java is inherited JpaRepository. So then can used findAll() here
        } else {
            return new ArrayList<>(); // not permissin. so, pass empty array
        }

    }

    
    // coustomer record is deleted. this means status is change to removed
    @DeleteMapping(value = "/pricelist/delete")
    public String deletePriceList(@RequestBody PriceList priceList) { // send with the data object (object come from
        // frontend to backend) via post. object has
        // primary key. this object can access using
        // @RequestBody
        // priceList is the object (frontend), so type should priceList

        // check loged user authorization
        // searching who are logged to the module
        Authentication auth = SecurityContextHolder.getContext().getAuthentication();
        // logged user object
        User logedUser = userDao.getByUsername(auth.getName());
        // add privilage to customer module
        Privilage userPrivilage = userPrivilageController.getPrivilageByUserPrivilage(auth.getName(), "price_list");
        if (userPrivilage.getPrivi_delete()) {
            // check ext
            if (priceList.getId() == null) {
                return "Delete Not Completed : Price List isn't exist...!";
            }

            // An ID is sent from the frontend. But the db doesn't have that id
            PriceList extPriceListById = priceListDao.getReferenceById(priceList.getId()); // getReferenceById is a
            // function,
            // auto generated to primary
            // key. so
            // aren't create function

            if (extPriceListById == null) {
                return "Delete Not Completed : Price List isn't exist...!";
            }

            // object is saved directly
            // try catch should write dueto access with database
            try {
                // 1 delete operator
                // what are the set from backend (set auto added data) -- auto added danne
                // required nisa
                extPriceListById.setDeleted_datetime(LocalDateTime.now()); // getting current date time
                extPriceListById.setDeleted_user(logedUser.getId());

                // why use extPriceListById instead pricelist only delete
                // if change records in pricelist object, delete works with updated records. but
                // we only want to change status to removed. firstly check whether exisisting,
                // if exisisting changing pricelist record and update.

                // change the status
                extPriceListById.setPriceliststatus_id(priceListStatusDao.getReferenceById(1)); // requesting object of
                // PriceListStatus. for
                // get
                // PriceListStatus so use
                // PriceListStatusDao in
                // PriceListController
                // getReferenceById can send value of primary key. so removed id is 3. it send

                // accsess data using dao
                priceListDao.save(extPriceListById); // // PriceList is the entity
                // save wala wenne update wimak. pricelist is object. it has pk
                // pricelistDao.delete(pricelist); record ekak db eken delete kirima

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

    // request post mapping for insert pricelist data [url ---> /pricelist/insert]
    @PostMapping(value = "/pricelist/insert")
    public String insertPriceList(@RequestBody PriceList priceList) { // send with the data object (object come from
        // frontend to backend) via post. object has
        // primary key. this object can access using
        // @RequestBody
        // user is the object (frontend), so type should priceList

        // check loged user authorization
        // searching who are logged to the module
        Authentication auth = SecurityContextHolder.getContext().getAuthentication();
        // logged user object
        User logedUser = userDao.getByUsername(auth.getName());

        // add privilage to priceList module
        Privilage userPrivilage = userPrivilageController.getPrivilageByUserPrivilage(auth.getName(), "price_list");
        if (userPrivilage.getPrivi_insert()) {
            // check duplicate
           

           
            // object is saved directly
            // try catch should write dueto access with database

            try {
                // price_list.setPassword(bCryptPasswordEncoder.encode(price_list.getPassword()));
                priceList.setAdded_user(logedUser.getId()); // id of logged user to the system. this id come from db
                priceList.setPricelistno(priceListDao.getNextPriceListNo()); // getNextPriceListNo has been defined under
                                                                         // PriceListDao.
                // reason - auto increment next pricelistno in db
                priceList.setAdded_datetime(LocalDateTime.now()); // getting current date time
                priceListDao.save(priceList); // persists (saves or updates) the pricelist object into the database.
                return "OK";

            } catch (Exception e) {
                return "Insert not completed :" + e.getMessage(); // exception.getMessage -- get the error message what
                                                                  // is
                                                                  // resaon to can't delete
            }

        } else {
            return "Insert not completed : You haven't Privilage";
        }

    }

    // request put mapping for insert pricelist data [url ---> /pricelist/update]
    @PutMapping(value = "/pricelist/update")
    public String updatePriceList(@RequestBody PriceList priceList) { // send with the data object (object come from
        // frontend to backend) via post. object has
        // primary key. this object can access using
        // @RequestBody
        // pricelist is the object (frontend), so type should pricelist

        // check loged user authorization
        // searching who are logged to the module
        Authentication auth = SecurityContextHolder.getContext().getAuthentication();
        // logged user object
        User logedUser = userDao.getByUsername(auth.getName());
        // add privilage to pricelist module
        Privilage userPrivilage = userPrivilageController.getPrivilageByUserPrivilage(auth.getName(), "price_list");
        if (userPrivilage.getPrivi_update()) {

            // check existing
            PriceList extPriceList = priceListDao.getReferenceById(priceList.getId());
            if (extPriceList == null) {
                return "User Delete not completed : User haven't exisist";
            }

            
            // duplicate check
           
            // object is saved directly
            // try catch should write dueto access with database

            try {
                // user.setPassword(bCryptPasswordEncoder.encode(user.getPassword()));
                priceList.setUpdated_datetime(LocalDateTime.now()); // getting current date time
                priceList.setUpdated_user(logedUser.getId());
                priceListDao.save(priceList); // persists (saves or updates) the user object into the database.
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

}



