package lk.tharinducreation.controller;

import java.util.List;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RestController;

import lk.tharinducreation.dao.ItemMeasuringTypeDao;
import lk.tharinducreation.entity.ItemMeasuringType;


// due to run mappping  -- implement karana mapping siyalla servelet container ekata add we
@RestController // need to run mappings
public class ItemMeasuringTypeController {

   // creating an instance ItemMeasuringType reason --> returning data using dao.

   // but dao is a interface. so can't implement instance. can implement an
   // instance @Autowired

   // creating an instance ItemMeasuringTypeDao reason --> returning data using dao.

   @Autowired // generate instance
   private ItemMeasuringTypeDao itemMeasuringTypeDao;

   // taking information of itemmeasuringtype and return to backend

   // request mapping for load alldata [url ---> /itemmeasuringtype/alldata  this url is used for purpose of testing]
   @GetMapping(value = "/itemmeasuringtype/alldata", produces = "application/json") // define type of data using produce

   // define function --> findAllData
   // should be return a list. generic type is used by list reason --> should
   // return itemumeasuringtype data
   public List<ItemMeasuringType> findAllData() {
      return itemMeasuringTypeDao.findAll(); // ItemMeasuringTypeDao.java is inherited JpaRepository. So then can used findAll()
                                       // here

   }

}
