package lk.tharinducreation.controller;

import java.util.List;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RestController;

import lk.tharinducreation.dao.DeliveryStatusDao;
import lk.tharinducreation.entity.DeliveryStatus;


// due to run mappping  -- implement karana mapping siyalla servelet container ekata add we
@RestController     //need to run mappings
public class DeliveryStatusController {

    //creating an instance DeliveryStatusDao  reason --> returning data using dao.

    //but dao is a interface. so can't implement instance. can implement an instance @Autowired

    //creating an instance DeliveryStatusDao  reason --> returning data using dao.

    @Autowired     //generate instance
	private DeliveryStatusDao deliveryStatusDao;

    //taking information of DeliveryStatus and return to backend

    
	// request mapping for get deliverystatus all data [url --->  /deliverystatus/alldata  this url is used for purpose of testing]
	@GetMapping(value =  "/deliverystatus/alldata" , produces = "application/json")  // define type of data using produce

	//    define function --> findAllData
		//should be return a list. generic type is used by list  reason --> should return Deliverystatus data
	public List<DeliveryStatus> findAllData() {
		return deliveryStatusDao.findAll();      //DeliveryStatusDao.java is inherited JpaRepository. So then can used findAll() here
	}


}
