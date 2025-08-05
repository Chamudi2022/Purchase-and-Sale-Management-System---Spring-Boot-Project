package lk.tharinducreation.controller;

import java.util.List;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RestController;

import lk.tharinducreation.dao.CustomerOrderStatusDao;
import lk.tharinducreation.entity.CustomerOrderStatus;


// due to run mappping  -- implement karana mapping siyalla servelet container ekata add we
@RestController     //need to run mappings
public class CustomerOrderStatusController {

    //creating an instance CustomerorderStatusDao  reason --> returning data using dao.

    //but dao is a interface. so can't implement instance. can implement an instance @Autowired

    //creating an instance CustomerorderStatusDao  reason --> returning data using dao.

    @Autowired     //generate instance
	private CustomerOrderStatusDao customerOrderStatusDao;

    //taking information of CustomerOrderStatus and return to backend

    
	// request mapping for get customerorderstatus all data [url --->  /customerorderstatus/alldata  this url is used for putpose of testing]
	@GetMapping(value =  "/customerorderstatus/alldata" , produces = "application/json")  // define type of data using produce

	//    define function --> findAllData
		//should be return a list. generic type is used by list  reason --> should return Customerorderstatus data
	public List<CustomerOrderStatus> findAllData() {
		return customerOrderStatusDao.findAll();      //CustomerorderstatusDao.java is inherited JpaRepository. So then can used findAll() here
	}


}
