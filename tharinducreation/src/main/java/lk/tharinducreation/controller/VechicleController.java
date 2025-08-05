package lk.tharinducreation.controller;

import java.util.List;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RestController;

import lk.tharinducreation.dao.VechicleDao;
import lk.tharinducreation.entity.Vechicle;


// due to run mappping  -- implement karana mapping siyalla servelet container ekata add we
@RestController     //need to run mappings
public class VechicleController {

    //creating an instance VechicleDao  reason --> returning data using dao.

    //but dao is a interface. so can't implement instance. can implement an instance @Autowired

    //creating an instance VechicleDao  reason --> returning data using dao.

    @Autowired     //generate instance
	private VechicleDao vechicleDao;

    //taking information of Vechicle and return to backend

    
	// request mapping for get vechicle all data [url --->  /vechicle/alldata  this url is used for purpose of testing]
	@GetMapping(value =  "/vechicle/alldata" , produces = "application/json")  // define type of data using produce

	//    define function --> findAllData
		//should be return a list. generic type is used by list  reason --> should return Vechicle data
	public List<Vechicle> findAllData() {
		return vechicleDao.findAll();      //VechicleDao.java is inherited JpaRepository. So then can used findAll() here
	}


}
