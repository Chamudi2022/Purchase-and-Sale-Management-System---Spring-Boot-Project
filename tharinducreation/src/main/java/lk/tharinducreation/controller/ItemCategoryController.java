package lk.tharinducreation.controller;

import java.util.List;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RestController;

import lk.tharinducreation.dao.ItemCategoryDao;
import lk.tharinducreation.entity.ItemCategory;

// due to run mappping  -- implement karana mapping siyalla servelet container ekata add we
@RestController // need to run mappings
public class ItemCategoryController {

   // creating an instance ItemCategory reason --> returning data using dao.

   // but dao is a interface. so can't implement instance. can implement an
   // instance @Autowired

   // creating an instance ItemCategoryDao reason --> returning data using dao.

   @Autowired // generate instance
   private ItemCategoryDao itemCategoryDao;

   // taking information of itemcategory and return to backend

   // request mapping for load alldata [url ---> /itemcategory/alldata  this url is used for putpose of testing]
   @GetMapping(value = "/itemcategory/alldata", produces = "application/json") // define type of data using produce

   // define function --> findAllData
   // should be return a list. generic type is used by list reason --> should
   // return itemcategory data
   public List<ItemCategory> findAllData() {
      return itemCategoryDao.findAll(); // ItemCategoryDao.java is inherited JpaRepository. So then can used findAll()
                                       // here

   }

}
