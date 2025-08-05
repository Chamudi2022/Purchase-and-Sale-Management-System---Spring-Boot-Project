package lk.tharinducreation.controller;

import java.util.List;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RestController;

import lk.tharinducreation.dao.SupplierStatusDao;
import lk.tharinducreation.entity.SupplierStatus;



// due to run mappping  -- implement karana mapping siyalla servelet container ekata add we
@RestController     //need to run mappings
public class SupplierStatusController {

    //creating an instance SupplierStatusDao  reason --> returning data using dao.

    //but dao is a interface. so can't implement instance. can implement an instance @Autowired

    //creating an instance SupplierStatusDao  reason --> returning data using dao.

    @Autowired     //generate instance
	private SupplierStatusDao supplierStatusDao;

    //taking information of SupplierStatus and return to backend

    
	// request mapping for get supplierstatus all data [url --->  /supplierstatus/alldata  this url is used for purpose of testing]
	@GetMapping(value = "supplierstatuses/alldata" , produces = "application/json")  // define type of data using produce

	//    define function --> findAllData
		//should be return a list. generic type is used by list  reason --> should return Supplierstatus data
	public List<SupplierStatus> findAllData() {
		return supplierStatusDao.findAll();      //SupplierDao.java is inherited JpaRepository. So then can used findAll() here
	}


}
