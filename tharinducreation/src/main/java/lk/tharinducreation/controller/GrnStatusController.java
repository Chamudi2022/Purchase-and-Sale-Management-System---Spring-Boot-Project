package lk.tharinducreation.controller;

import java.util.List;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RestController;

import lk.tharinducreation.dao.GrnStatusDao;
import lk.tharinducreation.entity.GrnStatus;


// due to run mappping  -- implement karana mapping siyalla servelet container ekata add we
@RestController     //need to run mappings
public class GrnStatusController {

    //creating an instance GrnStatusDao  reason --> returning data using dao.

    //but dao is a interface. so can't implement instance. can implement an instance @Autowired

    //creating an instance GrnStatusDao  reason --> returning data using dao.

    @Autowired     //generate instance
	private GrnStatusDao grnStatusDao;

    //taking information of GrnStatus and return to backend

    
	// request mapping for get grnstatus all data [url --->  /grnstatus/alldata  this url is used for purspose of testing]
	@GetMapping(value =  "/grnstatus/alldata" , produces = "application/json")  // define type of data using produce

	//    define function --> findAllData
		//should be return a list. generic type is used by list  reason --> should return grnstatus data
	public List<GrnStatus> findAllData() {
		return grnStatusDao.findAll();      //GrnStatuseDao.java is inherited JpaRepository. So then can used findAll() here
	}


}
