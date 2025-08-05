package lk.tharinducreation.controller;

import java.util.List;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RestController;

import lk.tharinducreation.dao.RoleDao;
import lk.tharinducreation.entity.Role;



// due to run mappping  -- implement karana mapping siyalla servelet container ekata add we
@RestController // need to run mappings
public class RoleController {

   // creating an instance RoleDao reason --> returning data using dao.

   // but dao is a interface. so can't implement instance. can implement an
   // instance @Autowired

   // creating an instance RoleDao reason --> returning data using dao.

   @Autowired // generate instance
   private RoleDao roleDao;

   // taking information of role and return to backend

   // request mapping for load alldata [url ---> /role/alldata   this url is used for putpose of testing]
   @GetMapping(value = "/role/alldata", produces = "application/json") // define type of data using produce
   // define function --> findAllData
   // should be return a list. generic type is used by list reason --> should
   // return role data
   public List<Role> findAllData() {
      return roleDao.findAll(); // RoleDao.java is inherited JpaRepository. So then can used findAll()
                                       // here

   }

   // request mapping for load alldata [url ---> /role/alldata   this url is used for putpose of testing]
   @GetMapping(value = "/role/listwithoutadmin", produces = "application/json") // define type of data using produce
   // define function --> findAllData
   // should be return a list. generic type is used by list reason --> should
   // return role data
   public List<Role> listWithoutAdmin() {
      return roleDao.listWithoutAdmin(); // RoleDao.java is inherited JpaRepository. So then can used findAll()
                                       // here

   }
  

   
   

}
