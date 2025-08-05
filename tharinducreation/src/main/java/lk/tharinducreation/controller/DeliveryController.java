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

import jakarta.transaction.Transactional;
import lk.tharinducreation.dao.DeliveryDao;
import lk.tharinducreation.dao.DeliveryStatusDao;
import lk.tharinducreation.dao.UserDao;
import lk.tharinducreation.entity.Delivery;
import lk.tharinducreation.entity.DeliveryHasCustomerInvoice;
import lk.tharinducreation.entity.Privilage;
import lk.tharinducreation.entity.User;

// due to run mappping  -- implement karana mapping siyalla servelet container ekata add we
@RestController // need to run mappings
public class DeliveryController {

   
    // taking information of privilage and return to backend

    // request mapping for load delivery UI [url ---> /delivery]
    @GetMapping(value = "/delivery")
    // mapping function
    // ModelAndView ----- return html
    public ModelAndView loadDeliveryUI() {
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
        ModelAndView DeliveryUI = new ModelAndView();
        // add UI
        DeliveryUI.setViewName("delivery.html");
        DeliveryUI.addObject("loggedusername", auth.getName()); // name of the data model , value --- getting name
                                                                     // of
        // the logged user.
        DeliveryUI.addObject("loggeduserphoto", logedUser.getUser_photo()); // --- getting photo of the logged user.
        DeliveryUI.addObject("title", "Tharindu Creation : Delivery Management"); // pass the tiltle from
                                                                                             // backend to
        // frontend
        return DeliveryUI;

    }

    // creating an instance deliveryDao reason --> returning data using dao.
    @Autowired
    private DeliveryDao deliveryDao; // generate instance

    @Autowired
    private UserPrivilageController userPrivilageController;

    @Autowired // generate instance
    private UserDao userDao;

    private DeliveryStatusDao deliveryStatusDao;

    // taking information of user and return to backend

    // request mapping for get delivery all data [url --->
    // delivery/alldata this
    // url is used for purpose of testing]
    @GetMapping(value = "/delivery/alldata", produces = "application/json") // define type of data using produce

    // define function --> findAllData
    // should be return a list. generic type is used by list reason --> should
    // return delivery data
    public List<Delivery> findAllData() {
        // check loged user authorization
        // searching who are logged to the module
        Authentication auth = SecurityContextHolder.getContext().getAuthentication();
        // add privilage to delivery module
        Privilage userPrivilage = userPrivilageController.getPrivilageByUserPrivilage(auth.getName(), "delivery");
        if (userPrivilage.getPrivi_select()) {
            return deliveryDao.findAll(Sort.by(Direction.DESC, "id")); // ordering the table desending order using
            // primary
            // key after data comes by findAll
            // deliveryDao.java is inherited JpaRepository. So then can used findAll()
            // here
        } else {
            return new ArrayList<>(); // not permission. so, pass empty array
        }

    }

    // delivery record is deleted. this means status is change to removed
    @DeleteMapping(value = "/delivery/delete")
    public String deleteDelivery(@RequestBody Delivery delivery) { // send with the data object (object
                                                                                  // come from
        // frontend to backend) via post. object has
        // primary key. this object can access using
        // @RequestBody
        // delivery is the object (frontend), so type should delivery

        // check loged user authorization
        // searching who are logged to the module
        Authentication auth = SecurityContextHolder.getContext().getAuthentication();
        // logged user object
        User logedUser = userDao.getByUsername(auth.getName());
        // add privilage to purchaseorder module
        Privilage userPrivilage = userPrivilageController.getPrivilageByUserPrivilage(auth.getName(), "delivery");
        if (userPrivilage.getPrivi_delete()) {
            // check ext
            if (delivery.getId() == null) {
                return "Delete Not Completed : Delivery isn't exist...!";
            }

            // An ID is sent from the frontend. But the db doesn't have that id
            Delivery extDeliveryById = deliveryDao.getReferenceById(delivery.getId()); // getReferenceById
                                                                                                           // is a
            // function,
            // auto generated to primary
            // key. so
            // aren't create function

            if (extDeliveryById == null) {
                return "Delete Not Completed : Delivery isn't exist...!";
            }

            // object is saved directly
            // try catch should write dueto access with database
            try {
                // 1 delete operator
                // what are the set from backend (set auto added data) -- auto added danne
                // required nisa
                extDeliveryById.setDeleted_datetime(LocalDateTime.now()); // getting current date time
                extDeliveryById.setDeleted_user(logedUser.getId());

                // why use extDeliveryById instead delivery only delete
                // if change records in delivery object, delete works with updated records.
                // but
                // we only want to change status to removed. firstly check whether exisisting,
                // if exisisting changing delivery record and update.

                // change the status
                extDeliveryById.setDeliverystatus_id(deliveryStatusDao.getReferenceById(3)); // requesting
                                                                                                            // object of
                // deliveryStatus. for
                // get
                // deliveryStatus so use
                // deliveryStatus in
                // deliveryStatusController
                // getReferenceById can send value of primary key. so removed id is 3. it send

                // 2 delete operator
                // association eke thiyena main side eka block karanawa. so main side eka
                // nathiwa submit karanna baha.required nisa. main side eka add karanna oni.
                // emanisa, list ekata siddawenawa loop ekakin read karala coi instance eken one
                // by one read karanawa delivery eka
                for (DeliveryHasCustomerInvoice coi : delivery.getDeliveryHasCustomerInvoiceList()) {
                    coi.setDelivery_id(delivery);

                }

                // accsess data using dao
                deliveryDao.save(extDeliveryById); // delivery is the entity
                // save wala wenne update wimak. delivery is object. it has pk
                // deliveryDao.delete(delivery); record ekak db eken delete kirima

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

    // request post mapping for insert delivery data [url ---> delivery/insert]
    @Transactional
    @PostMapping(value = "/delivery/insert")
    public String insertDelivery(@RequestBody Delivery delivery) { // send with the data object (object
                 System.out.println("kkkkkkkkkkkkk");                                                                 // come from
        // frontend to backend) via post. object has
        // primary key. this object can access using
        // @RequestBody
        // user is the object (frontend), so type should delivery

        // check loged user authorization
        // searching who are logged to the module
        Authentication auth = SecurityContextHolder.getContext().getAuthentication();
        // logged user object
        User logedUser = userDao.getByUsername(auth.getName());

        // add privilage to purchaseOrder module
        Privilage userPrivilage = userPrivilageController.getPrivilageByUserPrivilage(auth.getName(), "delivery");
        if (userPrivilage.getPrivi_insert()) {
            // check duplicate

            // object is saved directly
            // try catch should write dueto access with database

            try {
                // customer.setPassword(bCryptPasswordEncoder.encode(customer.getPassword()));
                delivery.setAdded_user(logedUser.getId()); // id of logged user to the system. this id come from db
                delivery.setDeliveryno(deliveryDao.getNextDeliveryNo()); // getNextDeliveryNo
                                                                                             // has been defined under
                                                                                             // deliveryDao.
                // reason - auto increment next deliveryno in db
                delivery.setAdded_datetime(LocalDateTime.now()); // getting current date time

                System.out.println(delivery);
                // 2 save operator
                // association eke thiyena main side eka block karanawa. so main side eka
                // nathiwa submit karanna baha.required nisa. main side eka add karanna oni.
                // emanisa, list ekata siddawenawa loop ekakin read karala coi instance eken one
                // by one read karanawa delivery eka
                for (DeliveryHasCustomerInvoice coi : delivery.getDeliveryHasCustomerInvoiceList()) {
                    coi.setDelivery_id(delivery);

                }

                // accsess data using dao
                deliveryDao.save(delivery); // persists (saves or updates) the delivery object into the
                                                      // database.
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

    // request put mapping for update delivery data [url --->
    // /delivery/update]
    @PutMapping(value = "/delivery/update")
    public String updateDelivery(@RequestBody Delivery delivery) { // send with the data object (object
                                                                                  // come from
        // frontend to backend) via post. object has
        // primary key. this object can access using
        // @RequestBody
        // delivery is the object (frontend), so type should delivery

        // check loged user authorization
        // searching who are logged to the module
        Authentication auth = SecurityContextHolder.getContext().getAuthentication();
        // logged user object
        User logedUser = userDao.getByUsername(auth.getName());
        // add privilage to delivery module
        Privilage userPrivilage = userPrivilageController.getPrivilageByUserPrivilage(auth.getName(), "delivery");
        if (userPrivilage.getPrivi_update()) {

            // check existing
            Delivery extDelivery = deliveryDao.getReferenceById(delivery.getId());
            if (extDelivery == null) {
                return "User Delete not completed : User haven't exisist";
            }

            // duplicate check

            // object is saved directly
            // try catch should write dueto access with database

            try {
                // user.setPassword(bCryptPasswordEncoder.encode(user.getPassword()));
                delivery.setUpdated_datetime(LocalDateTime.now()); // getting current date time
                delivery.setUpdated_user(logedUser.getId());

                // 2 update operator
                // association eke thiyena main side eka block karanawa. so main side eka
                // nathiwa submit karanna baha.required nisa. main side eka add karanna oni.
                // emanisa, list ekata siddawenawa loop ekakin read karala coi instance eken one
                // by one read karanawa delivery eka
                for (DeliveryHasCustomerInvoice coi : delivery.getDeliveryHasCustomerInvoiceList()) {
                    coi.setDelivery_id(delivery);

                }

                deliveryDao.save(delivery); // persists (saves or updates) the user object into the database.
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
