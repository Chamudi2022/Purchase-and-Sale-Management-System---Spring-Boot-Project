package lk.tharinducreation.controller;

import java.util.ArrayList;
import java.util.List;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.data.domain.Sort;
import org.springframework.data.domain.Sort.Direction;
import org.springframework.security.core.Authentication;
import org.springframework.security.core.context.SecurityContextHolder;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RestController;
import org.springframework.web.servlet.ModelAndView;

import lk.tharinducreation.dao.InventoryDao;
import lk.tharinducreation.dao.UserDao;
import lk.tharinducreation.entity.CustomerInvoice;
import lk.tharinducreation.entity.Inventory;
import lk.tharinducreation.entity.Privilage;
import lk.tharinducreation.entity.User;

// due to run mappping  -- implement karana mapping siyalla servelet container ekata add we
@RestController // need to run mappings
public class InventoryController {


     @Autowired
    private UserPrivilageController userPrivilageController;

    @Autowired // generate instance
    private UserDao userDao;

    @Autowired // generate instance
    private InventoryDao inventoryDao;

    // taking information of privilage and return to backend

    // request mapping for load inventory UI [url ---> /inventory]
    @GetMapping(value = "/inventory")
    // mapping function
    // ModelAndView ----- return html
    public ModelAndView loadInventoryUI() {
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
        ModelAndView inventoryUI = new ModelAndView();
        // add UI
        inventoryUI.setViewName("inventory.html");
        inventoryUI.addObject("loggedusername", auth.getName()); // name of the data model , value --- getting name of
                                                                // the logged user.
        inventoryUI.addObject("loggeduserphoto", logedUser.getUser_photo()); // --- getting photo of the logged user.
        inventoryUI.addObject("title", "Tharindu Creation : Inventory Management"); // pass the tiltle from backend to
                                                                                  // frontend
        return inventoryUI;

    }

       // define function --> findAllData
    // should be return a list. generic type is used by list reason --> should
    // return grn data
       // request mapping for load inventory UI [url ---> /inventory]
    @GetMapping(value = "/inventory/alldata", produces = "application/json")
    public List<Inventory> findAllData() {
        // check loged user authorization
        // searching who are logged to the module
        Authentication auth = SecurityContextHolder.getContext().getAuthentication();
        // add privilage to grn module
        Privilage userPrivilage = userPrivilageController.getPrivilageByUserPrivilage(auth.getName(),
                "inventory");
        if (userPrivilage.getPrivi_select()) {
            return inventoryDao.findAll(Sort.by(Direction.DESC, "id")); // ordering the table desending order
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

}
