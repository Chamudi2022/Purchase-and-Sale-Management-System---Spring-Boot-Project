package lk.tharinducreation.controller;

import java.math.BigDecimal;
import java.time.LocalDateTime;
import java.util.ArrayList;
import java.util.List;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.data.domain.Sort;
import org.springframework.data.domain.Sort.Direction;
import org.springframework.security.core.Authentication;
import org.springframework.security.core.context.SecurityContextHolder;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RestController;
import org.springframework.web.servlet.ModelAndView;

import lk.tharinducreation.dao.CustomerInvoiceDao;
import lk.tharinducreation.dao.InventoryDao;
import lk.tharinducreation.dao.UserDao;
import lk.tharinducreation.entity.CustomerInvoice;
import lk.tharinducreation.entity.CustomerinvoiceHasItem;
import lk.tharinducreation.entity.Inventory;
import lk.tharinducreation.entity.Privilage;
import lk.tharinducreation.entity.User;

// due to run mappping  -- implement karana mapping siyalla servelet container ekata add we
@RestController // need to run mappings
public class CustomerInvoiceController {

    // taking information of privilage and return to backend

    // request mapping for load customerinvoice UI [url ---> /customerinvoice]
    @GetMapping(value = "/customerinvoice")
    // mapping function
    // ModelAndView ----- return html
    public ModelAndView loadCustomerInvoiceUI() {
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
        ModelAndView customerInvoiceUI = new ModelAndView();
        // add UI
        customerInvoiceUI.setViewName("customerinvoice.html");
        customerInvoiceUI.addObject("loggedusername", auth.getName()); // name of the data model , value --- getting
                                                                       // name
                                                                       // of
        // the logged user.
        customerInvoiceUI.addObject("loggeduserphoto", logedUser.getUser_photo()); // --- getting photo of the logged
                                                                                   // user.
        customerInvoiceUI.addObject("title", "Tharindu Creation : Customer Invoice Management"); // pass the tiltle from
        // backend to
        // frontend
        return customerInvoiceUI;

    }

    // creating an instance customerinvoiceDao reason --> returning data using dao.
    @Autowired
    private CustomerInvoiceDao customerInvoiceDao; // generate instance

    @Autowired
    private UserPrivilageController userPrivilageController;

    @Autowired // generate instance
    private UserDao userDao;

    @Autowired
    private InventoryDao inventoryDao; // generate instance

    // taking information of user and return to backend

    // request mapping for get customerinvoice all data [url --->
    // customerinvoice/alldata this
    // url is used for purpose of testing]
    @GetMapping(value = "/customerinvoice/alldata", produces = "application/json") // define type of data using produce

    // define function --> findAllData
    // should be return a list. generic type is used by list reason --> should
    // return grn data
    public List<CustomerInvoice> findAllData() {
        // check loged user authorization
        // searching who are logged to the module
        Authentication auth = SecurityContextHolder.getContext().getAuthentication();
        // add privilage to grn module
        Privilage userPrivilage = userPrivilageController.getPrivilageByUserPrivilage(auth.getName(),
                "customer_invoice");
        if (userPrivilage.getPrivi_select()) {
            return customerInvoiceDao.findAll(Sort.by(Direction.DESC, "id")); // ordering the table desending order
                                                                              // using
            // primary
            // key after data comes by findAll
            // customerinvoiceDao.java is inherited JpaRepository. So then can used
            // findAll()
            // here
        } else {
            return new ArrayList<>(); // not permission. so, pass empty array
        }

    }

    // request post mapping for insert customerinvoice data [url --->
    // customerinvoice/insert]
    
    @PostMapping(value = "/customerinvoice/insert")
    public String insertCustomerInvoice(@RequestBody CustomerInvoice customerInvoice) { // send with the data object
                                                                                        // (object
        System.out.println("kkkkkkkkkkkkk"); // come from
        // frontend to backend) via post. object has
        // primary key. this object can access using
        // @RequestBody
        // user is the object (frontend), so type should customerinvoice

        // check loged user authorization
        // searching who are logged to the module
        Authentication auth = SecurityContextHolder.getContext().getAuthentication();
        // logged user object
        User logedUser = userDao.getByUsername(auth.getName());

        // add privilage to grn module
        Privilage userPrivilage = userPrivilageController.getPrivilageByUserPrivilage(auth.getName(),
                "customer_invoice");
        if (userPrivilage.getPrivi_insert()) {
            // check duplicate

            // object is saved directly
            // try catch should write dueto access with database

            try {

                // inventory eka down kirima
                for (CustomerinvoiceHasItem chi : customerInvoice.getCustomerinvoiceHasItemList()) {
                    Inventory extInventory = inventoryDao.getInventory(chi.getItem_id().getId());
                    if (extInventory != null) {
                        if (extInventory.getAvailable_qrt().compareTo(chi.getQuantity()) < 0) {
                            return "Insert not completed : Item Inventory "
                                    + extInventory.getItem_id().getItemfullname() + " not enought..!";
                        }
                    } else {
                        return "Insert not completed : Item Inventory Not Available...!";
                    }
                }

                // customer.setPassword(bCryptPasswordEncoder.encode(customer.getPassword()));
                customerInvoice.setAdded_user(logedUser.getId()); // id of logged user to the system. this id come from
                                                                  // db
                customerInvoice.setCustomerinvoiceno(customerInvoiceDao.getNextCustomerInvoiceNo()); // getNextCustomerInvoiceNo
                customerInvoice.setPaidamount(BigDecimal.ZERO);
                // has been defined under
                // customerinvoiceDao.
                // reason - auto increment next customerinvoiceno in db
                customerInvoice.setAdded_datetime(LocalDateTime.now()); // getting current date time

                System.out.println(customerInvoice);
                // 2 save operator
                // association eke thiyena main side eka block karanawa. so main side eka
                // nathiwa submit karanna baha.required nisa. main side eka add karanna oni.
                // emanisa, list ekata siddawenawa loop ekakin read karala coi instance eken one
                // by one read karanawa customerInvoice eka
                for (CustomerinvoiceHasItem coi : customerInvoice.getCustomerinvoiceHasItemList()) {
                    coi.setCustomerinvoice_id(customerInvoice);

                }

                // accsess data using dao
                customerInvoiceDao.save(customerInvoice); // persists (saves or updates) the customerInvoice object into
                                                          // the
                // database.

                // dependencies

                // customer payment form eke invoice amount ekata value eka enne customer
                // invoice module eke thiyena net amount eka
                // create customer payment object
                // CustomerPayment customerPayment =
                // customerInvoiceDao.getReferenceById(customerInvoice.getNetamount().getId());
                // customerPayment.setInvoiceamount(customerInvoice.getNetamount());
                // inventory eka down kirima(Customer Invoice eken)
                for (CustomerinvoiceHasItem chi : customerInvoice.getCustomerinvoiceHasItemList()) {
                    Inventory extInventory = inventoryDao.getInventory(chi.getItem_id().getId());
                    if (extInventory != null) { // inventory eka exisit wenam,
                        extInventory.setAvailable_qrt(extInventory.getAvailable_qrt().subtract(chi.getQuantity()));

                        inventoryDao.save(extInventory);
                    }
                }

                return "OK";

            } catch (Exception e) {
                return "Insert not completed :" + e.getMessage(); // exception.getMessage -- get the error message what
                                                                  // is
                                                                  // resaon to can't insert
            }

        } else {
            return "Insert not completed : You haven't Privilage";
        }

    }



    // customer invoice module eke customer kenek select karama ema customerta adala
    // customer invoice no eka customer invoice drop down ekata enna oni
    // request mapping for get object [url ---> /customerinvoice/?customerid= ]
    // url is used for purpose of testing]
	@GetMapping(value = "/customerinvoice/getListWithCustomerInvoiceByCustomer/{customerid}", produces = "application/json") // define type of data using																						// produce
	public List<CustomerInvoice>getListWithCustomerInvoiceByCustomer(@PathVariable("customerid") Integer customerid) {
		 	return customerInvoiceDao.getListWithCustomerInvoiceByCustomer(customerid);
		
	}
}
