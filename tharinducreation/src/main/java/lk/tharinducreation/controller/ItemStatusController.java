package lk.tharinducreation.controller;

import java.util.List;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RestController;

import lk.tharinducreation.dao.ItemStatusDao;
import lk.tharinducreation.entity.ItemStatus;

// due to run mappping  -- implement karana mapping siyalla servelet container ekata add we
@RestController // need to run mappings
public class ItemStatusController {

   // creating an instance ItemStatus reason --> returning data using dao.

   // but dao is a interface. so can't implement instance. can implement an
   // instance @Autowired

   // creating an instance ItemStatusDao reason --> returning data using dao.

   @Autowired // generate instance
   private ItemStatusDao itemStatusDao;

   // taking information of itemstatus and return to backend

   // request mapping for load alldata [url ---> /itemstatus/alldata  this url is used for putpose of testing]
   @GetMapping(value = "/itemstatus/alldata", produces = "application/json") // define type of data using produce

   // define function --> findAllData
   // should be return a list. generic type is used by list reason --> should
   // return itemstatus data
   public List<ItemStatus> findAllData() {
      return itemStatusDao.findAll(); // ItemStatusDao.java is inherited JpaRepository. So then can used findAll()
                                       // here

   }

   

}
