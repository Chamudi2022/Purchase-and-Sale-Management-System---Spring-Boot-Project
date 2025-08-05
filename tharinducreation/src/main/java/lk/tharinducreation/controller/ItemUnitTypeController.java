package lk.tharinducreation.controller;

import java.util.List;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RestController;

import lk.tharinducreation.dao.ItemUnitTypeDao;
import lk.tharinducreation.entity.ItemUnitType;

// due to run mappping  -- implement karana mapping siyalla servelet container ekata add we
@RestController // need to run mappings
public class ItemUnitTypeController {

   // creating an instance ItemUnitType reason --> returning data using dao.

   // but dao is a interface. so can't implement instance. can implement an
   // instance @Autowired

   // creating an instance ItemUnitTypeDao reason --> returning data using dao.

   @Autowired // generate instance
   private ItemUnitTypeDao itemUnitTypeDao;

   // taking information of itemunittype and return to backend

   // request mapping for load alldata [url ---> /itemunittype/alldata  this url is used for purpose of testing]
   @GetMapping(value = "/itemunittype/alldata", produces = "application/json") // define type of data using produce

   // define function --> findAllData
   // should be return a list. generic type is used by list reason --> should
   // return itemunittype data
   public List<ItemUnitType> findAllData() {
      return itemUnitTypeDao.findAll(); // ItemUnitTypeDao.java is inherited JpaRepository. So then can used findAll()
                                       // here

   }

}
