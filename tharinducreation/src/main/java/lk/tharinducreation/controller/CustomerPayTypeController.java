package lk.tharinducreation.controller;

import java.util.List;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RestController;

import lk.tharinducreation.dao.CustomerPayTypeDao;
import lk.tharinducreation.entity.CustomerPayType;


// due to run mappping  -- implement karana mapping siyalla servelet container ekata add we
@RestController // need to run mappings
public class CustomerPayTypeController {

   // creating an instance CustomerPayType reason --> returning data using dao.

   // but dao is a interface. so can't implement instance. can implement an
   // instance @Autowired

   // creating an instance CustomerPayTypeDao reason --> returning data using dao.

   @Autowired // generate instance
   private CustomerPayTypeDao customerPayTypeDao;

   // taking information of customerPayType and return to backend

   // request mapping for load alldata [url ---> /customerPayType/alldata  this url is used for purpose of testing]
   @GetMapping(value = "/customerpaytype/alldata", produces = "application/json") // define type of data using produce

   // define function --> findAllData
   // should be return a list. generic type is used by list reason --> should
   // return customerPayType data
   public List<CustomerPayType> findAllData() {
      return customerPayTypeDao.findAll(); // CustomerPayTypeDao.java is inherited JpaRepository. So then can used findAll()
                                       // here

   }

}
