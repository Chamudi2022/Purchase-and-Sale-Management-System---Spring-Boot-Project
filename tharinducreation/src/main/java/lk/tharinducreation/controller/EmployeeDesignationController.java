package lk.tharinducreation.controller;

import java.util.List;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RestController;

import lk.tharinducreation.dao.EmployeeDesignationDao;
import lk.tharinducreation.entity.EmployeeDesignation;

// due to run mappping  -- implement karana mapping siyalla servelet container ekata add we
@RestController // need to run mappings
public class EmployeeDesignationController {

   // creating an instance DesignationDao reason --> returning data using dao.

   // but dao is a interface. so can't implement instance. can implement an
   // instance @Autowired

   // creating an instance DesignationDao reason --> returning data using dao.

   @Autowired // generate instance
   private EmployeeDesignationDao employeeDesignationDao;

   // taking information of designation and return to backend

   // request mapping for load alldata [url ---> /designation/alldata  this url is used for putpose of testing]
   @GetMapping(value = "/designation/alldata", produces = "application/json") // define type of data using produce

   // define function --> findAllData
   // should be return a list. generic type is used by list reason --> should
   // return dasignation data
   public List<EmployeeDesignation> findAllData() {
      return employeeDesignationDao.findAll(); // DesignationDao.java is inherited JpaRepository. So then can used findAll()
                                       // here

   }

}
