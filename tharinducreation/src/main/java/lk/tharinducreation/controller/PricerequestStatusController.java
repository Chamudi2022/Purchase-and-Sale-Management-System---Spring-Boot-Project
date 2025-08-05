package lk.tharinducreation.controller;

import java.util.List;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RestController;

import lk.tharinducreation.dao.PriceRequestStatusDao;
import lk.tharinducreation.entity.PricerequestStatus;



// due to run mappping  -- implement karana mapping siyalla servelet container ekata add we
@RestController     //need to run mappings
public class PricerequestStatusController {

    //creating an instance PricerequestStatus  reason --> returning data using dao.

    //but dao is a interface. so can't implement instance. can implement an instance @Autowired

    //creating an instance PricerequestStatusDao  reason --> returning data using dao.

    @Autowired     //generate instance
	private PriceRequestStatusDao priceRequestStatusDao;

    //taking information of PriceRequestStatus and return to backend

    
	// request mapping for get PriceRequestStatus all data [url --->  /pricerequeststatus/alldata  this url is used for putpose of testing]
	@GetMapping(value =  "/pricerequeststatus/alldata" , produces = "application/json")  // define type of data using produce

	//    define function --> findAllData
		//should be return a list. generic type is used by list  reason --> should return Pricerequeststatus data
	public List<PricerequestStatus> findAllData() {
		return priceRequestStatusDao.findAll();      //PricerequestDao.java is inherited JpaRepository. So then can used findAll() here
	}


}
