// 1) filtering ekak hithana widiya

//kagen kaawada
//kaagen kiwwama ekkenekkta wada inna puluwan
//kaawada kiwwama ekkenei - meyawa hoya ganna (dao,entity,controller hadanna) meyage table eke querya liyanna


//filtering one or more param
   //text into select
   //select into select / list / table

//filter karaganna data list ekakata danawana,
    //fillDataIntoTableThree() function use karala columnList[] eka use karala data daanna puluwan

// 2) report
     // query
     //table / chart / summery

     //workbench eke query eka liyanna
     //test the query
     //ReportDao.java
     //ReportDataController.java (create mapping)
     //test in url
     //ReportUIController.java
     //.js
     //topnavbar.html

     //report walata mulinma query ekak liyaddi parameters nathiwa liyanna 

//table kihipayak join karala query liyanna cartision product use karanawa
  // ex: purchaseorder,purchaseorder_has_item,item tables 3na compare kirima
    //purchaseorder table ekata join karanawa purchaseorder_has_item,item table deka
      //report ekak gahanna kiwwoth e report eka gahanna awashya tables tika aragena run karanna
        //table 3knam join condition 2 kak enna oni
           //purchaseorder id eka sambanda wenawa purchaseorder_has_item eke purchaseorder eke fk eka thiyenawa
           //purchaseorder_has_item eke item_id eka sambanda wenawa 

           //purchaseorder table eke liwwe
           //SELECT i.itemfullname, sum(pohi.quantity) FROM tharinducreation.purchaseorder as po, tharinducreation.purchaseorder_has_item as pohi,tharinducreation.item as i where po.id=pohi.purchaseorder_id and pohi.item_id=i.id group by i.itemfullname having sum(pohi.quantity)>300;

//aluthin haduwa ui eka dashboard ekata aragena log wena kenek anuwa ema module ekata access nathi karanna kiyanna puluwan
 // 1) db eke privilage module table ekata daanna
 // 2) privilage form eken access nathi karanna


 //log unu kenage role eka anuwa thawa monawahari karanna kiwwoth
     //log unu kenage wisthara ganima
     // 1) LoginController.java wala  /moduleWithoutUser wage service ekak liyala log wena kenage name,role,designation set kirima. e anuwa disable hide wenam ewa karanna puluwan



//user ge update ekedi password change karama change karapu password eka thamai db ekata yanna oni. eka change karanne LoginController.java wala liyala thiyena pahatha code eka userupdate eke liyanna


 //user eke update ekakin password eka change karala pennanna kiwwoth,

  //old password ekak thiyenawada balanna
      // if (changeUser.getOldpassword() != null) {   //password ekak ewala
      //    //ewapu password eka exsisting password ekata equal weada noweda
      //    if ( bCryptPasswordEncoder.matches(changeUser.getOldpassword(),extUser.getPassword())) { //compare karanawa bCryptPasswordEncoder magin. meya laga thiyenwa matches function eka , changeUser ha extUser laga thiyena oldpasswords,password compare karanne
      //   //matches function eken wenne denna equale nam true return karanawa
      //   if (!bCryptPasswordEncoder.matches(changeUser.getNewpassword(),extUser.getPassword())) {  //compare karanawa bCryptPasswordEncoder magin. meya laga thiyenwa matches function eka , changeUser ha extUser laga thiyena newpassword and password compare karanne. meya inequalenam,
      //     extUser.setPassword(bCryptPasswordEncoder.encode(changeUser.getNewpassword())); //exsisting userta set karanawa password eka changer userge new password eka
          
      //   }
      //   else{   //matches function eken wenne denna equale nowenam false return karanawa
      //       return "Change Settings Not Completed : Password not Change ...!";
      //   }

      //    }else{  //matches function eken wenne denna equale nowenam false return karanawa
      //        return "Change Settings Not Completed : Old Password not matched ...!";
      //    }
        
        
      // }



      //deleteMapping ekedi record eka delete table ekakata pass karanna  (user account ekak nathi kenekwa delete karanna ha all coloumns genalla nathnam costructor eke ithuru coloumns tikath add karaganna)

      //delete karama wenne status eka change wena eka. status eka change eka unata e delete unu records thiyenneth ekama table eke. delete unu ayawa wenama table ekaka daala pennanna.
       //ex: employee table eke delete karapu records tika wenama table ekata daanna kiwwoth pahatha steps follow karanna.
        //1) er eke employee table eke ER eke copy ekak aran paste karanna. me paste karapu table eke name eka wenas karanna employee_delete lesa
        //2) synchronize karanna
        //3) Employee.java wala copy ekak aragena paste karala name eka wenas karanna Employee_delete.java lesa. e file eke class ekath change karanna Employee_delete lesa. table name ekath change karaganna.
        //4) EmployeeDao.java copy karala paste karanna. eke name eka change karanna EmployeeDeleteDao.java lesa.  me file eke EmployeeDeleteDao Extends <Employee_delete> lesa change karanna. E file eke kalin liyala thiyena codes remove karanna
        //5) EmployeeController.java wala @Autowired karaganna EmployeeDeleteDao.
        //6) EmployeeController.java wala @DeleteMapping ekedi 
                 // employeeDao.save(); meka uncomment karala ethanama EmployeeDeleteDao.save(extEmployeeById) type karanna.
        //7) public String deleteEmployee(@RequestBody Employee_delete employee)
        //8) Mapping ekak liyanna pahatha widiyata




             	// employee record is deleted. this means status is change to removed





  // @DeleteMapping(value = "/employee/delete")
	// public String deleteEmployee(@RequestBody Employee_delete employee) { // send with the data object (object come from

  //           //check ext
	// 		if (employee.getId() == null) {
	// 			return "Delete Not Completed : Employee isn't exist...!";
	// 		}

		
	// 		Employee extEmployeeById = employeeDao.getReferenceById(employee.getId()); 
																						

	// 		if (extEmployeeById == null) {
	// 			return "Delete Not Completed : Employee isn't exist...!";
	// 		}

			
	// 		try {
				
	// 			employee.setDelete_datetime(LocalDateTime.now()); // getting current date time
	// 			employee.setDelete_user_id(logedUser.getId(1)); // id of logged user to the system. this id come from db

				

	// 			// change the status
	// 			employee.setEmployeestatus_id(employeeStatusDao.getReferenceById(3)); 
						
          // int empid = extEmployeeById.getId();
         // employee.setId = (null);
	// 			employeeDeleteDao.save(employee); 
  //       employeeDao.delete(employeeDao.getReferenceById(empid));

	// 			// 3 dependencies

	// 			return "OK";
	// 		} catch (Exception e) {
	// 			return "Delete not competed :" + e.getMessage(); 
																	
	// 		} 
	// 	} 



  //employee_delete table ekata delete karapu record eka add wela thiyenawa
	
// ----------------------------------------------------------------------------------------------------------------------------------------------

   //employee_delete table ekata watunu id ekaata wena attribute ekak daala ekata set karala remove karanna puluwan


       //EmployeeController.java 

        
      // @GetMapping(value = "/employee/alldata", produces = "application/json")           
      // public List<Employee> findAllData() {
	 
			// List<Employee> employees = employeeDao.findAll(Sort.by(Direction.DESC, "id")); 
			// List<Employee_delete> employeesDelete = employeeDeleteDao.findAll(Sort.by(Direction.DESC, "id")); 
      // for(Employee_delete employee_delete : employeesDelete){
      //    employees.
      // }

	               


const filterSampleTest = ()=>{
    //value eka ganne dennama select wiya yuthui

    //dennagema value eka empty nam thamai filtering eka liyanne
    if (selectTestType.value != "" && selectTestCategory.value != "") {
        //filtering ekak liyanakota data genna gannawa(samahara data db eken genna gannawa, samahara data e welawe ethana generate karaganna oni)
        //filter wela enne sample test nisa e data list eka genna ganna oni. filter karanna use karanne test_type ha test_category

        //query / request variable

        //text field eken value ekak ganne nam, elementId.value.id  
        //drop down ekak name JSON.parse(elementId.value).object ekata relevent propertya access karanna oni.(id,name, code e adala property eka)
         let dataListParam = getServiceRequest('/sampletest/bytypecategory?type='+JSON.parse(selectTestType.value),id+ "&category=" + JSON.parse(selectTestCategory.value).id); // aniwaryen json pass karanna oni dynamic drop down nisa. drop down static nam just value use karanna puluwan

         //path variable - param name danne naha mehidi, path eka separate wenne /
          let dataListPath = getServiceRequest('/sampletest/bytypecategory/'+JSON.parse(selectTestType.value)+ "/" + JSON.parse(selectTestCategory.value)); // aniwaryen json pass karanna oni dynamic drop down nisa. drop down static nam just value use karanna puluwan

    }
}


