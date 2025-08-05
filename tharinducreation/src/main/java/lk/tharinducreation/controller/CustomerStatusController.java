package lk.tharinducreation.controller;

import java.util.List;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RestController;

import lk.tharinducreation.dao.CustomerStatusDao;
import lk.tharinducreation.entity.CustomerStatus;




// due to run mappping  -- implement karana mapping siyalla servelet container ekata add we
@RestController     //need to run mappings
public class CustomerStatusController {

    //creating an instance CustomerStatusDao  reason --> returning data using dao.

    //but dao is a interface. so can't implement instance. can implement an instance @Autowired

    //creating an instance CustomerStatusDao  reason --> returning data using dao.

    @Autowired     //generate instance
	private CustomerStatusDao customerStatusDao;

    //taking information of CustomerStatus and return to backend

    
	// request mapping for get customerstatus all data [url --->  /customerstatus/alldata  this url is used for putpose of testing]
	@GetMapping(value =  "/customerstatus/alldata" , produces = "application/json")  // define type of data using produce

	//    define function --> findAllData
		//should be return a list. generic type is used by list  reason --> should return Customerstatus data
	public List<CustomerStatus> findAllData() {
		return customerStatusDao.findAll();      //CustomerDao.java is inherited JpaRepository. So then can used findAll() here
	}


}
