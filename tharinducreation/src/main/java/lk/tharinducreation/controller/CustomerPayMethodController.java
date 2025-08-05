package lk.tharinducreation.controller;

import java.util.List;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RestController;

import lk.tharinducreation.dao.CustomerPayMethodDao;
import lk.tharinducreation.entity.CustomerPayMethod;

// due to run mappping  -- implement karana mapping siyalla servelet container ekata add we
@RestController // need to run mappings
public class CustomerPayMethodController {

   // creating an instance CustomerPayMethodDao reason --> returning data using dao.

   // but dao is a interface. so can't implement instance. can implement an
   // instance @Autowired

   // creating an instance CustomerPayMethodDao reason --> returning data using dao.

   @Autowired // generate instance
   private CustomerPayMethodDao customerPayMethodDao;

   // taking information of customerPayMethod and return to backend

   // request mapping for load alldata [url ---> /customerpaymethod/alldata  this url is used for purpose of testing]
   @GetMapping(value = "/customerpaymethod/alldata", produces = "application/json") // define type of data using produce

   // define function --> findAllData
   // should be return a list. generic type is used by list reason --> should
   // return customerPayMethod data
   public List<CustomerPayMethod> findAllData() {
      return customerPayMethodDao.findAll(); // CustomerPayMethodDao.java is inherited JpaRepository. So then can used findAll()
                                       // here

   }

}
