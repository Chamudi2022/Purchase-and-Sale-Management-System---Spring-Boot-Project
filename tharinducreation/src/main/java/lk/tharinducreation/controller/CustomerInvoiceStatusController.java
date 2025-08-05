package lk.tharinducreation.controller;

import java.util.List;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RestController;

import lk.tharinducreation.dao.CustomerInvoiceStatusDao;
import lk.tharinducreation.entity.CustomerInvoiceStatus;


// due to run mappping  -- implement karana mapping siyalla servelet container ekata add we
@RestController     //need to run mappings
public class CustomerInvoiceStatusController {

    //creating an instance CustomerInvoiceStatusDao  reason --> returning data using dao.

    //but dao is a interface. so can't implement instance. can implement an instance @Autowired

    //creating an instance CustomerInvoiceStatusDao  reason --> returning data using dao.

    @Autowired     //generate instance
	private CustomerInvoiceStatusDao customerInvoiceStatusDao;

    //taking information of customerInvoiceStatus and return to backend

    
	// request mapping for get customerinvoicestatus all data [url --->  /customerinvoicestatus/alldata  this url is used for purspose of testing]
	@GetMapping(value =  "/customerinvoicestatus/alldata" , produces = "application/json")  // define type of data using produce

	//    define function --> findAllData
		//should be return a list. generic type is used by list  reason --> should return customerinvoicestatus data
	public List<CustomerInvoiceStatus> findAllData() {
		return customerInvoiceStatusDao.findAll();      //CustomerInvoiceStatusDao.java is inherited JpaRepository. So then can used findAll() here
	}


}
