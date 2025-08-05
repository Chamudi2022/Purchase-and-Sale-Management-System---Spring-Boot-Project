package lk.tharinducreation.controller;

import java.util.List;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RestController;

import lk.tharinducreation.dao.PurchaseOrderStatusDao;
import lk.tharinducreation.entity.PurchaseOrderStatus;



// due to run mappping  -- implement karana mapping siyalla servelet container ekata add we
@RestController     //need to run mappings
public class PurchaseOrderStatusController {

    //creating an instance PurchaseOrderStatusDao  reason --> returning data using dao.

    //but dao is a interface. so can't implement instance. can implement an instance @Autowired

    //creating an instance PurchaseOrderStatusDao  reason --> returning data using dao.

    @Autowired     //generate instance
	private PurchaseOrderStatusDao purchaseOrderStatusDao;

    //taking information of PurchaseOrderStatus and return to backend

    
	// request mapping for get purchaseOrderStatus all data [url --->  /purchaseorderstatus/alldata  this url is used for purspose of testing]
	@GetMapping(value =  "/purchaseorderstatus/alldata" , produces = "application/json")  // define type of data using produce

	//    define function --> findAllData
		//should be return a list. generic type is used by list  reason --> should return purchaseorderstatus data
	public List<PurchaseOrderStatus> findAllData() {
		return purchaseOrderStatusDao.findAll();      //PurchaseOrderStatuseDao.java is inherited JpaRepository. So then can used findAll() here
	}


}
