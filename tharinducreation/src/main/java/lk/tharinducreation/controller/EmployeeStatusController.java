package lk.tharinducreation.controller;

import java.util.List;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RestController;

import lk.tharinducreation.dao.EmployeeStatusDao;

import lk.tharinducreation.entity.EmployeeStatus;



// due to run mappping  -- implement karana mapping siyalla servelet container ekata add we
@RestController     //need to run mappings
public class EmployeeStatusController {

    //creating an instance EmployeeStatusDao  reason --> returning data using dao.

    //but dao is a interface. so can't implement instance. can implement an instance @Autowired

    //creating an instance EmployeeStatusDao  reason --> returning data using dao.

    @Autowired     //generate instance
	private EmployeeStatusDao employeeStatusDao;

    //taking information of EmployeeStatus and return to backend

    
	// request mapping for get employeestatus all data [url --->  /employeestatus/alldata  this url is used for putpose of testing]
	@GetMapping(value =  "/employeestatus/alldata" , produces = "application/json")  // define type of data using produce

	//    define function --> findAllData
		//should be return a list. generic type is used by list  reason --> should return Employeestatus data
	public List<EmployeeStatus> findAllData() {
		return employeeStatusDao.findAll();      //EmployeeDao.java is inherited JpaRepository. So then can used findAll() here
	}


}
