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
import org.springframework.web.bind.annotation.RestController;
import org.springframework.web.servlet.ModelAndView;

import lk.tharinducreation.dao.CustomerDao;
import lk.tharinducreation.dao.CustomerStatusDao;
import lk.tharinducreation.dao.UserDao;
import lk.tharinducreation.entity.Customer;
import lk.tharinducreation.entity.Privilage;
import lk.tharinducreation.entity.User;

// due to run mappping  -- implement karana mapping siyalla servelet container ekata add we
@RestController // need to run mappings
public class CustomerController {

    // taking information of privilage and return to backend

    // request mapping for load customer UI [url ---> /customer]
    @GetMapping(value = "/customer")
    // mapping function
    // ModelAndView ----- return html
    public ModelAndView loadCustomerUI() {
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
        ModelAndView customerUI = new ModelAndView();
        // add UI
        customerUI.setViewName("customer.html");
        customerUI.addObject("loggedusername", auth.getName()); // name of the data model , value --- getting name of
                                                                // the logged user.
        customerUI.addObject("loggeduserphoto", logedUser.getUser_photo()); // --- getting photo of the logged user.
        customerUI.addObject("title", "Tharindu Creation : Customer Management"); // pass the tiltle from backend to
                                                                                  // frontend
        return customerUI;

    }

    //customer invoice ekedi, customerslawa ganna oni e customerslage customer order pending wena 

    // request mapping for get object [url ---> /customer/getCustomerByCustomerOrderStatus ]
	// url is used for purpose of testing]
	@GetMapping(value = "/customer/getCustomerByCustomerOrderStatus" , produces = "application/json") // define type of data using produce
	public List<Customer> getCustomerByCustomerOrderStatus(){
           // System.out.println(customerDao.getCustomerByCustomerOrderStatus();
			return customerDao.getCustomerByCustomerOrderStatus(); 
	}

    // creating an instance customerDao reason --> returning data using dao.
    @Autowired
    private CustomerDao customerDao; // generate instance

    @Autowired
    private UserPrivilageController userPrivilageController;

    @Autowired // generate instance
    private UserDao userDao;

    @Autowired // generate instance
    private CustomerStatusDao customerStatusDao;

    // taking information of user and return to backend

    // request mapping for get cutomer all data [url ---> /customer/alldata this
    // url is used for putpose of testing]
    @GetMapping(value = "/customer/alldata", produces = "application/json") // define type of data using produce

    // define function --> findAllData
    // should be return a list. generic type is used by list reason --> should
    // return customer data
    public List<Customer> findAllData() {
        // check loged user authorization
        // searching who are logged to the module
        Authentication auth = SecurityContextHolder.getContext().getAuthentication();
        // add privilage to customer module
        Privilage userPrivilage = userPrivilageController.getPrivilageByUserPrivilage(auth.getName(), "customer");
        if (userPrivilage.getPrivi_select()) {
            return customerDao.findAll(Sort.by(Direction.DESC, "id")); // ordering the table desending order using
                                                                       // primary
            // key after data comes by findAll
            // userDao.java is inherited JpaRepository. So then can used findAll() here
        } else {
            return new ArrayList<>(); // not permissin. so, pass empty array
        }

    }

    // coustomer record is deleted. this means status is change to removed
    @DeleteMapping(value = "/customer/delete")
    public String deleteCustomer(@RequestBody Customer customer) { // send with the data object (object come from
        // frontend to backend) via post. object has
        // primary key. this object can access using
        // @RequestBody
        // customer is the object (frontend), so type should customer

        // check loged user authorization
        // searching who are logged to the module
        Authentication auth = SecurityContextHolder.getContext().getAuthentication();
        // logged user object
        User logedUser = userDao.getByUsername(auth.getName());
        // add privilage to customer module
        Privilage userPrivilage = userPrivilageController.getPrivilageByUserPrivilage(auth.getName(), "customer");
        if (userPrivilage.getPrivi_delete()) {
            // check ext
            if (customer.getId() == null) {
                return "Delete Not Completed : Customer isn't exist...!";
            }

            // An ID is sent from the frontend. But the db doesn't have that id
            Customer extCustomerById = customerDao.getReferenceById(customer.getId()); // getReferenceById is a
                                                                                       // function,
                                                                                       // auto generated to primary
                                                                                       // key. so
                                                                                       // aren't create function

            if (extCustomerById == null) {
                return "Delete Not Completed : Customer isn't exist...!";
            }

            // object is saved directly
            // try catch should write dueto access with database
            try {
                // 1 delete operator
                // what are the set from backend (set auto added data) -- auto added danne
                // required nisa
                extCustomerById.setDeleted_datetime(LocalDateTime.now()); // getting current date time
                extCustomerById.setDeleted_user(logedUser.getId());
                
                // why use extCustomerById instead customer only delete
				// if change records in customer object, delete works with updated records. but
				// we only want to change status to removed. firstly check whether exisisting,
				// if exisisting changing customer record and update.

				// change the status
				extCustomerById.setCustomerstatus_id(customerStatusDao.getReferenceById(2)); // requesting object of
                // CustomerStatus. for
                // get
                // CustomerStatus so use
                // CustomerStatusDao in
                // CustomerController
                // getReferenceById can send value of primary key. so removed id is 3. it send


				// accsess data using dao
                customerDao.save(extCustomerById); // // customer is the entity
				// save wala wenne update wimak. customer is object. it has pk
				// customerDao.delete(customer); record ekak db eken delete kirima
			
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

    // request post mapping for insert customer data [url ---> /customer/insert]
    @PostMapping(value = "/customer/insert")
    public String insertCustomer(@RequestBody Customer customer) { // send with the data object (object come from
        // frontend to backend) via post. object has
        // primary key. this object can access using
        // @RequestBody
        // user is the object (frontend), so type should customer

        // check loged user authorization
        // searching who are logged to the module
        Authentication auth = SecurityContextHolder.getContext().getAuthentication();
        // logged user object
        User logedUser = userDao.getByUsername(auth.getName());

        // add privilage to customer module
        Privilage userPrivilage = userPrivilageController.getPrivilageByUserPrivilage(auth.getName(), "customer");
        if (userPrivilage.getPrivi_insert()) {
            // check duplicate
            Customer extCustomerByEmail = customerDao.getByEmail(customer.getEmail()); // getByEmail should be defined
                                                                                       // under CustomerDao
            // this record has been saved in db
            if (extCustomerByEmail != null) {
                return "Save Not Completed : Enterd Email " + customer.getEmail() + " Value is already existed...!";
            }

            Customer extCustomerByMobileNo = customerDao.getByMobileNo(customer.getMobileno()); // getByMobileNo should
                                                                                                // be defined under
                                                                                                // CustomerDao
            // this record has been saved in db
            if (extCustomerByMobileNo != null) {
                return "Save Not Completed : Enterd Mobile No " + customer.getMobileno()
                        + " Value is already existed...!";
            }

            // object is saved directly
            // try catch should write dueto access with database

            try {
                // customer.setPassword(bCryptPasswordEncoder.encode(customer.getPassword()));
                customer.setAdded_user(logedUser.getId()); // id of logged user to the system. this id come from db
                customer.setCustomerno(customerDao.getNextCustomerNo()); // getNextCustomerNo has been defined under
                                                                 // customerDao.
                // reason - auto increment next customerno in db
                customer.setAdded_datetime(LocalDateTime.now()); // getting current date time
                customerDao.save(customer); // persists (saves or updates) the customer object into the database.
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

    // request put mapping for insert customer data [url ---> /customer/update]
    @PutMapping(value = "/customer/update")   
    public String updateCustomer(@RequestBody Customer customer) { // send with the data object (object come from
        // frontend to backend) via post. object has
        // primary key. this object can access using
        // @RequestBody
        // customer is the object (frontend), so type should customer

        // check loged user authorization
        // searching who are logged to the module
        Authentication auth = SecurityContextHolder.getContext().getAuthentication();
        // logged user object
        User logedUser = userDao.getByUsername(auth.getName());
        // add privilage to customer module
        Privilage userPrivilage = userPrivilageController.getPrivilageByUserPrivilage(auth.getName(), "customer");
        if (userPrivilage.getPrivi_update()) {

            // check existing
            Customer extCustomer = customerDao.getReferenceById(customer.getId());
            if (extCustomer == null) {
                return "User Update not completed : User haven't exisist";
            }

           Customer extCustomerByEmail = customerDao.getByEmail(customer.getEmail()); // getByEmail should be defined
																						// under
																						// CustomerDao
			// this record has been saved in db && checking whether same changed record and
			// exisisting record
			if (extCustomerByEmail != null && extCustomerByEmail.getId() != customer.getId()) {
				return "Update Not Completed : Enterd Email " + customer.getEmail() + " Value is already existed...!";
			}


            // duplicate check
            Customer extCustomerByMobileNo = customerDao.getByEmail(customer.getMobileno()); // getByMobileNo should be
                                                                                             // defined
            // under
            // CustomerDao
            // this record has been saved in db
            if (extCustomerByMobileNo != null&& extCustomerByEmail.getId() != customer.getId()) {
                return "Update Not Completed : Enterd Mobile No " + customer.getMobileno() 
                        + " Value is already existed...!";
            }

            // object is saved directly
            // try catch should write dueto access with database

            try {
                // user.setPassword(bCryptPasswordEncoder.encode(user.getPassword()));
                customer.setUpdated_datetime(LocalDateTime.now()); // getting current date time
                customer.setUpdated_user(logedUser.getId());
                customerDao.save(customer); // persists (saves or updates) the user object into the database.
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
