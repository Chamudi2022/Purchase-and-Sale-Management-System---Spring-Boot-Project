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

import jakarta.transaction.Transactional;
import lk.tharinducreation.dao.PurchaseOrderDao;
import lk.tharinducreation.dao.PurchaseOrderStatusDao;
import lk.tharinducreation.dao.UserDao;
import lk.tharinducreation.entity.Privilage;
import lk.tharinducreation.entity.PurchaseOrder;
import lk.tharinducreation.entity.PurchaseOrderHasItem;
import lk.tharinducreation.entity.User;

// due to run mappping  -- implement karana mapping siyalla servelet container ekata add we
@RestController // need to run mappings
public class PurchaseOrderController {

   
    // taking information of privilage and return to backend

    // request mapping for load purchaseorder UI [url ---> /purchaseorder]
    @GetMapping(value = "/purchaseorder")
    // mapping function
    // ModelAndView ----- return html
    public ModelAndView loadPurchaseOrderUI() {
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
        ModelAndView purchaseOrderUI = new ModelAndView();
        // add UI
        purchaseOrderUI.setViewName("purchaseorder.html");
        purchaseOrderUI.addObject("loggedusername", auth.getName()); // name of the data model , value --- getting name
                                                                     // of
        // the logged user.
        purchaseOrderUI.addObject("loggeduserphoto", logedUser.getUser_photo()); // --- getting photo of the logged user.
        purchaseOrderUI.addObject("title", "Tharindu Creation : Purchase Order Management"); // pass the tiltle from
                                                                                             // backend to
        // frontend
        return purchaseOrderUI;

    }

    // creating an instance purchaseOrderDao reason --> returning data using dao.
    @Autowired
    private PurchaseOrderDao purchaseOrderDao; // generate instance

    @Autowired
    private UserPrivilageController userPrivilageController;

    @Autowired // generate instance
    private UserDao userDao;

    private PurchaseOrderStatusDao purchaseOrderStatusDao;

    // taking information of user and return to backend

    // request mapping for get purchaseorder all data [url --->
    // /purchaseorder/alldata this
    // url is used for purpose of testing]
    @GetMapping(value = "/purchaseorder/alldata", produces = "application/json") // define type of data using produce

    // define function --> findAllData
    // should be return a list. generic type is used by list reason --> should
    // return purchaseorder data
    public List<PurchaseOrder> findAllData() {
        // check loged user authorization
        // searching who are logged to the module
        Authentication auth = SecurityContextHolder.getContext().getAuthentication();
        // add privilage to purchaseorder module
        Privilage userPrivilage = userPrivilageController.getPrivilageByUserPrivilage(auth.getName(), "purchase_order");
        if (userPrivilage.getPrivi_select()) {
            return purchaseOrderDao.findAll(Sort.by(Direction.DESC, "id")); // ordering the table desending order using
            // primary
            // key after data comes by findAll
            // purchaseOrderDao.java is inherited JpaRepository. So then can used findAll()
            // here
        } else {
            return new ArrayList<>(); // not permission. so, pass empty array
        }
    }

      //grn module eke supplierwa select karama e supplierge purchase order eke status eka received wena orders purchase order dropdown ekata enna oni.

	 // request mapping for get object [url ---> /purchaseOrder/getSupplierOrderBysupplierSupplierStatus=1supplier_id=? ]
	// url is used for purpose of testing]
	@GetMapping(value = "/purchaseOrder/getSupplierOrderBysupplierSupplierStatus" , params = {"supplier_id"} , produces = "application/json") // define type of data using produce
	public List<PurchaseOrder> getSupplierOrderBysupplierSupplierStatus(@RequestParam("supplier_id") Integer supplier_id){
           // System.out.println(purchaseorderDao.getSupplierOrderBysupplierSupplierStatus(supplier_id);
			return purchaseOrderDao.getSupplierOrderBysupplierSupplierStatus(supplier_id); 
	}

    // purchaseorder record is deleted. this means status is change to removed
    @DeleteMapping(value = "/purchaseorder/delete")
    public String deletePurchaseOrder(@RequestBody PurchaseOrder purchaseOrder) { // send with the data object (object
                                                                                  // come from
        // frontend to backend) via post. object has
        // primary key. this object can access using
        // @RequestBody
        // purchaseorder is the object (frontend), so type should purchaseorder

        // check loged user authorization
        // searching who are logged to the module
        Authentication auth = SecurityContextHolder.getContext().getAuthentication();
        // logged user object
        User logedUser = userDao.getByUsername(auth.getName());
        // add privilage to purchaseorder module
        Privilage userPrivilage = userPrivilageController.getPrivilageByUserPrivilage(auth.getName(), "purchase_order");
        if (userPrivilage.getPrivi_delete()) {
            // check ext
            if (purchaseOrder.getId() == null) {
                return "Delete Not Completed : Purchase Order isn't exist...!";
            }

            // An ID is sent from the frontend. But the db doesn't have that id
            PurchaseOrder extPurchaseOrderById = purchaseOrderDao.getReferenceById(purchaseOrder.getId()); // getReferenceById
                                                                                                           // is a
            // function,
            // auto generated to primary
            // key. so
            // aren't create function

            if (extPurchaseOrderById == null) {
                return "Delete Not Completed : Purchase Order isn't exist...!";
            }

            // object is saved directly
            // try catch should write dueto access with database
            try {
                // 1 delete operator
                // what are the set from backend (set auto added data) -- auto added danne
                // required nisa
                extPurchaseOrderById.setDeleted_datetime(LocalDateTime.now()); // getting current date time
                extPurchaseOrderById.setDeleted_user(logedUser.getId());

                // why use extPurchaseOrderById instead purchaseorder only delete
                // if change records in purchaseorder object, delete works with updated records.
                // but
                // we only want to change status to removed. firstly check whether exisisting,
                // if exisisting changing purchaseorder record and update.

                // change the status
                extPurchaseOrderById.setPurchaseorderstatus_id(purchaseOrderStatusDao.getReferenceById(3)); // requesting
                                                                                                            // object of
                // purchaseOrderStatus. for
                // get
                // purchaseOrderStatus so use
                // purchaseOrderStatus in
                // purchaseOrderController
                // getReferenceById can send value of primary key. so removed id is 3. it send

                // 2 delete operator
                // association eke thiyena main side eka block karanawa. so main side eka
                // nathiwa submit karanna baha.required nisa. main side eka add karanna oni.
                // emanisa, list ekata siddawenawa loop ekakin read karala coi instance eken one
                // by one read karanawa purchaseorder eka
                for (PurchaseOrderHasItem coi : purchaseOrder.getPurchaseOrderHasItemList()) {
                    coi.setPurchaseorder_id(purchaseOrder);

                }

                // accsess data using dao
                purchaseOrderDao.save(extPurchaseOrderById); // // purchaseOrder is the entity
                // save wala wenne update wimak. purchaseOrder is object. it has pk
                // purchaseOrderDao.delete(purchaseOrder); record ekak db eken delete kirima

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

    // request post mapping for insert purchaseOrder data [url ---> purchaseorder/insert]
    @Transactional
    @PostMapping(value = "/purchaseorder/insert")
    public String insertPurchaseOrder(@RequestBody PurchaseOrder purchaseOrder) { // send with the data object (object
                 System.out.println("kkkkkkkkkkkkk");                                                                 // come from
        // frontend to backend) via post. object has
        // primary key. this object can access using
        // @RequestBody
        // user is the object (frontend), so type should purchaseOrder

        // check loged user authorization
        // searching who are logged to the module
        Authentication auth = SecurityContextHolder.getContext().getAuthentication();
        // logged user object
        User logedUser = userDao.getByUsername(auth.getName());

        // add privilage to purchaseOrder module
        Privilage userPrivilage = userPrivilageController.getPrivilageByUserPrivilage(auth.getName(), "purchase_order");
        if (userPrivilage.getPrivi_insert()) {
            // check duplicate

            // object is saved directly
            // try catch should write dueto access with database

            try {
                // customer.setPassword(bCryptPasswordEncoder.encode(customer.getPassword()));
                purchaseOrder.setAdded_user(logedUser.getId()); // id of logged user to the system. this id come from db
                purchaseOrder.setPurchaseorderno(purchaseOrderDao.getNextPurchaseOrderNo()); // getNextPurchaseOrderNo
                                                                                             // has been defined under
                                                                                             // purchaseOrderDao.
                // reason - auto increment next purchaseorderno in db
                purchaseOrder.setAdded_datetime(LocalDateTime.now()); // getting current date time

                System.out.println(purchaseOrder);
                // 2 save operator
                // association eke thiyena main side eka block karanawa. so main side eka
                // nathiwa submit karanna baha.required nisa. main side eka add karanna oni.
                // emanisa, list ekata siddawenawa loop ekakin read karala coi instance eken one
                // by one read karanawa purchaseorder eka
                for (PurchaseOrderHasItem coi : purchaseOrder.getPurchaseOrderHasItemList()) {
                    coi.setPurchaseorder_id(purchaseOrder);

                }

                // accsess data using dao
                purchaseOrderDao.save(purchaseOrder); // persists (saves or updates) the purchaseOrder object into the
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

    // request put mapping for update purchaseOrder data [url --->
    // /purchaseOrder/update]
    @PutMapping(value = "/purchaseorder/update")
    public String updatePurchaseOrder(@RequestBody PurchaseOrder purchaseOrder) { // send with the data object (object
                                                                                  // come from
        // frontend to backend) via post. object has
        // primary key. this object can access using
        // @RequestBody
        // purchaseOrder is the object (frontend), so type should purchaseOrder

        // check loged user authorization
        // searching who are logged to the module
        Authentication auth = SecurityContextHolder.getContext().getAuthentication();
        // logged user object
        User logedUser = userDao.getByUsername(auth.getName());
        // add privilage to purchaseOrder module
        Privilage userPrivilage = userPrivilageController.getPrivilageByUserPrivilage(auth.getName(), "purchase_order");
        if (userPrivilage.getPrivi_update()) {

            // check existing
            PurchaseOrder extPurchaseOrder = purchaseOrderDao.getReferenceById(purchaseOrder.getId());
            if (extPurchaseOrder == null) {
                return "User Delete not completed : User haven't exisist";
            }

            // duplicate check

            // object is saved directly
            // try catch should write dueto access with database

            try {
                // user.setPassword(bCryptPasswordEncoder.encode(user.getPassword()));
                purchaseOrder.setUpdated_datetime(LocalDateTime.now()); // getting current date time
                purchaseOrder.setUpdated_user(logedUser.getId());

                // 2 update operator
                // association eke thiyena main side eka block karanawa. so main side eka
                // nathiwa submit karanna baha.required nisa. main side eka add karanna oni.
                // emanisa, list ekata siddawenawa loop ekakin read karala coi instance eken one
                // by one read karanawa purchaseorder eka
                for (PurchaseOrderHasItem coi : purchaseOrder.getPurchaseOrderHasItemList()) {
                    coi.setPurchaseorder_id(purchaseOrder);

                }

                purchaseOrderDao.save(purchaseOrder); // persists (saves or updates) the user object into the database.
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
