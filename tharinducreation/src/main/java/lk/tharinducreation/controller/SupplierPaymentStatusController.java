package lk.tharinducreation.controller;

import java.util.List;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RestController;

import lk.tharinducreation.dao.SupplierPaymentStatusDao;
import lk.tharinducreation.entity.SupplierPaymentStatus;



// due to run mappping  -- implement karana mapping siyalla servelet container ekata add we
@RestController     //need to run mappings
public class SupplierPaymentStatusController {

    //creating an instance SupplierPaymentStatusDao  reason --> returning data using dao.

    //but dao is a interface. so can't implement instance. can implement an instance @Autowired

    //creating an instance SupplierPaymentStatusDao  reason --> returning data using dao.

    @Autowired     //generate instance
	private SupplierPaymentStatusDao supplierPaymentStatusDao;

    //taking information of SupplierPaymentStatus and return to backend

    // request mapping for get supplierpaymentstatus all data [url --->  /supplierpaymentstatus/alldata  this url is used for purpose of testing]
	@GetMapping(value =  "/supplierpaymentstatus/alldata" , produces = "application/json")  // define type of data using produce

	//    define function --> findAllData
		//should be return a list. generic type is used by list  reason --> should return SupplierPaymentStatus data
	public List<SupplierPaymentStatus> findAllData() {
		return supplierPaymentStatusDao.findAll();      //EmployeeDao.java is inherited JpaRepository. So then can used findAll() here
	}


}
