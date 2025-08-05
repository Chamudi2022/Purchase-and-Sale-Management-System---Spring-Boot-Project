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
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.RestController;
import org.springframework.web.servlet.ModelAndView;

import lk.tharinducreation.dao.GrnDao;
import lk.tharinducreation.dao.InventoryDao;
import lk.tharinducreation.dao.PurchaseOrderDao;
import lk.tharinducreation.dao.PurchaseOrderStatusDao;
import lk.tharinducreation.dao.SupplierDao;
import lk.tharinducreation.dao.SupplierPaymentDao;
import lk.tharinducreation.dao.UserDao;
import lk.tharinducreation.entity.Grn;
import lk.tharinducreation.entity.GrnHasItem;
import lk.tharinducreation.entity.Inventory;
import lk.tharinducreation.entity.Privilage;
import lk.tharinducreation.entity.PurchaseOrder;
import lk.tharinducreation.entity.PurchaseOrderHasItem;
import lk.tharinducreation.entity.Supplier;
import lk.tharinducreation.entity.User;

// due to run mappping  -- implement karana mapping siyalla servelet container ekata add we
@RestController // need to run mappings
public class GrnController {

    // taking information of privilage and return to backend

    // request mapping for load purchaseorder UI [url ---> /grn]
    @GetMapping(value = "/grn")
    // mapping function
    // ModelAndView ----- return html
    public ModelAndView loadGrnUI() {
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
        ModelAndView grnUI = new ModelAndView();
        // add UI
        grnUI.setViewName("grn.html");
        grnUI.addObject("loggedusername", auth.getName()); // name of the data model , value --- getting name
                                                           // of
        // the logged user.
        grnUI.addObject("loggeduserphoto", logedUser.getUser_photo()); // --- getting photo of the logged user.
        grnUI.addObject("title", "Tharindu Creation : Grn Management"); // pass the tiltle from
                                                                        // backend to
        // frontend
        return grnUI;

    }

    // creating an instance grnDao reason --> returning data using dao.
    @Autowired
    private GrnDao grnDao; // generate instance

    @Autowired
    private PurchaseOrderDao purchaseOrderDao; // generate instance

    @Autowired
    private PurchaseOrderStatusDao purchaseOrderStatusDao; // generate instance

    @Autowired
    private InventoryDao inventoryDao; // generate instance

    @Autowired
    private SupplierDao supplierDao; // generate instance

    @Autowired
    private SupplierPaymentDao supplierPaymentDao; // generate instance

    @Autowired
    private UserPrivilageController userPrivilageController;

    @Autowired // generate instance
    private UserDao userDao;

    // taking information of user and return to backend

    // request mapping for get grn all data [url --->
    // grn/alldata this
    // url is used for purpose of testing]
    @GetMapping(value = "/grn/alldata", produces = "application/json") // define type of data using produce

    // define function --> findAllData
    // should be return a list. generic type is used by list reason --> should
    // return grn data
    public List<Grn> findAllData() {
        // check loged user authorization
        // searching who are logged to the module
        Authentication auth = SecurityContextHolder.getContext().getAuthentication();
        // add privilage to grn module
        Privilage userPrivilage = userPrivilageController.getPrivilageByUserPrivilage(auth.getName(), "grn");
        if (userPrivilage.getPrivi_select()) {
            return grnDao.findAll(Sort.by(Direction.DESC, "id")); // ordering the table desending order using
            // primary
            // key after data comes by findAll
            // grnDao.java is inherited JpaRepository. So then can used findAll()
            // here
        } else {
            return new ArrayList<>(); // not permission. so, pass empty array
        }

    }

    // request post mapping for insert grn data [url ---> grn/insert]
    // @Transactional
    @PostMapping(value = "/grn/insert")  
    public String insertGrn(@RequestBody Grn grn) { // send with the data object (object
        System.out.println("kkkkkkkkkkkkk"); // come from
        // frontend to backend) via post. object has
        // primary key. this object can access using
        // @RequestBody
        // user is the object (frontend), so type should grn

        // check loged user authorization
        // searching who are logged to the module
        Authentication auth = SecurityContextHolder.getContext().getAuthentication();
        // logged user object
        User logedUser = userDao.getByUsername(auth.getName());

        // add privilage to grn module
        Privilage userPrivilage = userPrivilageController.getPrivilageByUserPrivilage(auth.getName(), "grn");
        if (userPrivilage.getPrivi_insert()) {
            // check duplicate

            // object is saved directly
            // try catch should write dueto access with database

            try {
                // customer.setPassword(bCryptPasswordEncoder.encode(customer.getPassword()));
                grn.setAdded_user(logedUser.getId()); // id of logged user to the system. this id come from db
                grn.setGrnno(grnDao.getNextGrnNo()); // getNextGrnNo
                                                     // has been defined under
                                                     // grnDao.
                // reason - auto increment next grnno in db
                grn.setAdded_datetime(LocalDateTime.now()); // getting current date time

                System.out.println(grn);
                // 2 save operator
                // association eke thiyena main side eka block karanawa. so main side eka
                // nathiwa submit karanna baha.required nisa. main side eka add karanna oni.
                // emanisa, list ekata siddawenawa loop ekakin read karala coi instance eken one
                // by one read karanawa purchaseorder eka
                for (GrnHasItem coi : grn.getGrnHasItemList()) {
                    coi.setGrn_id(grn);

                }

                // accsess data using dao
                grnDao.save(grn); // persists (saves or updates) the grn object into the
                                  // database.

                // dependency

                // grn module eka submit karata passe purchase order status eka received lesa
                // change wenawa
                // create purchase order object
                PurchaseOrder purchaseOrder = purchaseOrderDao.getReferenceById(grn.getPurchaseorder_id().getId());
                purchaseOrder.setPurchaseorderstatus_id(purchaseOrderStatusDao.getReferenceById(2)); // status eka 2
                                                                                                     // wena purchase
                                                                                                     // order object eka
                                                                                                     // getReferenceById
                                                                                                     // method eka use
                                                                                                     // karala
                                                                                                     // purchaseOrderStatusDao
                                                                                                     // walin gannawa.
                                                                                                     // eya set karanawa
                                                                                                     // purchaseOrder
                                                                                                     // object ekata
                // purchase order module eke save karanna oni. purchase order module eke inner
                // form ekak thiyena nisa for loop ekak liyanna oni

                // 2 save operator
                // association eke thiyena main side eka block karanawa. so main side eka
                // nathiwa submit karanna baha.required nisa. main side eka add karanna oni.
                // emanisa, list ekata siddawenawa loop ekakin read karala coi instance eken one
                // by one read karanawa purchaseorder eka
                for (PurchaseOrderHasItem poi : purchaseOrder.getPurchaseOrderHasItemList()) {
                    poi.setPurchaseorder_id(purchaseOrder);
                }

                // accsess data using dao
                purchaseOrderDao.save(purchaseOrder); // persists (saves or updates) the purchaseOrder object into the
                                                      // database.

                // supplier module eke ariase amount eka ekathu wenawa, grn module eke net
                // amount ekata
                // create supplier payment object
                Supplier supplier = supplierDao.getReferenceById(grn.getSupplier_id().getId());
                // access to the supplier module
                supplier.setAriaseamount(supplier.getAriaseamount().add(grn.getNetamount()));
                // supplier ge inner form ekak nathi nisa kelinma save karanna puluwan
                supplierDao.save(supplier); // persists (saves or updates) the supplier object into the
                                            // database.

                // inventory eka up kirima(grn eka submit karama)
                for (GrnHasItem ghi : grn.getGrnHasItemList()) {
                    Inventory extInventory = inventoryDao.getInventory(ghi.getItem_id().getId());
                    if (extInventory != null) { // inventory eka exisit wenam,
                        extInventory.setAvailable_qrt(extInventory.getAvailable_qrt().add(ghi.getQuantity()));
                        extInventory.setTotal_qty(extInventory.getTotal_qty().add(ghi.getQuantity()));
                        inventoryDao.save(extInventory);
                    } else { // inventory eka exisit wenne nathnam,
                        // create new inventory object
                        Inventory newInventory = new Inventory();
                        newInventory.setAvailable_qrt(ghi.getQuantity()); // set available quantity
                        newInventory.setTotal_qty(ghi.getQuantity()); // set total quantity
                        newInventory.setDamage_qty(BigDecimal.ZERO); // set damage quantity is zero
                        newInventory.setItem_id(ghi.getItem_id());

                        // save inventory record
                        inventoryDao.save(newInventory);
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




    // supplier payment module eke supplierwa select karama e supplierta adala grn
    // enna oni status eka received wena ewa grn dropdown ekata enna oni.

    // request mapping for get object [url --->
    // /supplierpayment/getGrnBysupplierGrnStatus=1supplier_id=? ]
    // url is used for purpose of testing]
    @GetMapping(value = "/supplierpayment/getGrnBysupplierGrnStatus", params = {
            "supplier_id" }, produces = "application/json") // define type of data using produce
    public List<Grn> getGrnBysupplierGrnStatus(@RequestParam("supplier_id") Integer supplier_id) {
        return grnDao.getGrnBysupplierGrnStatus(supplier_id); 
    }
}