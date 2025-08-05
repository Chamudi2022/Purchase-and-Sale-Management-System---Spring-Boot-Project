package lk.tharinducreation.controller;

import java.util.List;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RestController;

import lk.tharinducreation.dao.CustomerPaymentStatusDao;
import lk.tharinducreation.entity.CustomerPaymentStatus;



// due to run mappping  -- implement karana mapping siyalla servelet container ekata add we
@RestController     //need to run mappings
public class CustomerPaymentStatusController {

    //creating an instance CustomerPaymentStatusDao  reason --> returning data using dao.

    //but dao is a interface. so can't implement instance. can implement an instance @Autowired

    //creating an instance CustomerPaymentStatusDao  reason --> returning data using dao.

    @Autowired     //generate instance
	private CustomerPaymentStatusDao customerPaymentStatusDao;

    //taking information of CustomerPaymentStatus and return to backend

    // request mapping for get customerpaymentstatus all data [url --->  /customerpaymentstatus/alldata  this url is used for purpose of testing]
	@GetMapping(value =  "/customerpaymentstatus/alldata" , produces = "application/json")  // define type of data using produce

	//    define function --> findAllData
		//should be return a list. generic type is used by list  reason --> should return CustomerPaymentStatus data
	public List<CustomerPaymentStatus> findAllData() {
		return customerPaymentStatusDao.findAll();      //CustomerPaymentStatusDao.java is inherited JpaRepository. So then can used findAll() here
	}


}
