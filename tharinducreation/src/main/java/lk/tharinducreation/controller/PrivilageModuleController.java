package lk.tharinducreation.controller;

import java.util.List;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RestController;


import lk.tharinducreation.dao.PrivilageModuleDao;
import lk.tharinducreation.entity.PrivilageModule;



// due to run mappping  -- implement karana mapping siyalla servelet container ekata add we
@RestController // need to run mappings
public class PrivilageModuleController {

   // creating an instance privilageModuleDao reason --> returning data using dao.

   // but dao is a interface. so can't implement instance. can implement an
   // instance @Autowired

   // creating an instance privilageModuleDao reason --> returning data using dao.

   @Autowired // generate instance
   private PrivilageModuleDao privilageModuleDao;

   // taking information of module and return to backend

   // request mapping for load alldata [url ---> /module/alldata   this url is used for putpose of testing]
   @GetMapping(value = "/module/alldata", produces = "application/json") // define type of data using produce

   // define function --> findAllData
   // should be return a list. generic type is used by list reason --> should
   // return module data
   public List<PrivilageModule> findAllData() {
      return privilageModuleDao.findAll(); // PrivilageModuleDao.java is inherited JpaRepository. So then can used findAll()
                                       // here

   }

}
