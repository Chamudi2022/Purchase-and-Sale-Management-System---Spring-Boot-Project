// browser load event handler
window.addEventListener("load", () => {



// fillDataIntoTableThree in tablecommon.js
    // when table load, stopping button dispaly
    buttonModify.style.display = "none";


  // call refresh table function
  refreshPrivilageTable();

  // call refresh form function
  refreshPrivilageForm();



});

//define function for refresh form
const refreshPrivilageForm = () => {

  //1 create global object
  // reason ==  2 define properties in created object (in validation)
  //  3 if value is valid and create property and value set to property within object (in validation)

  privilage = new Object();

  // should clean text element
     formPrivilage.reset();

   //set button visibility
   privilageButtonSubmit.style.visibility = "visible";
   privilageButtonEdit.style.visibility = "hidden";

  // remove js validation colour  --  intializing
  setDefualt([selectRole, selectModule]);


  //taking data to privilage --  function is defined under commonFunction 
  roles =  getServiceRequest("/role/alldata");
  // reciving data from db to frontend


  modules = getServiceRequest("/module/alldata");

  // reciving data from db to frontend


  fillDropDown(selectRole, "Select User Role", roles, "name");

  fillDropDown(selectModule, "Select User Modules", modules, "name");

   // remove js validation colour  --  intializing checkboxes
  checkBoxSelect.checked = false;  // can't check 
  privilage.privi_select = false;  //should false properties relating checkboxes
  labelSelect.innerText = "Select Privilage Not Granted";     //set default value

  checkBoxInsert.checked = false; // can't check
  privilage.privi_insert = false; //should false properties relating checkboxes
  labelInsert.innerText = "Insert Privilage Not Granted";     //set default value

  checkBoxUpdate.checked = false; // can't check  
  privilage.privi_update = false; //should false properties relating checkboxes            
  labelUpdate.innerText = "Update Privilage Not Granted";      //set default value

  checkBoxDelete.checked = false; // can't check  
  privilage.privi_delete = false; //should false properties relating checkboxes           
  labelDelete.innerText = "Delete Privilage Not Granted";      //set default value
}

// refresh table area
// create a function dueto refresh table area submit,update,delete 


const refreshPrivilageTable = () => {

   //taking data to privilage --  function is defined under commonFunction  
  let privilages = getServiceRequest("/privilage/alldata");
   // reciving data from db to frontend

  // data types
    // string  = string / date / number
    // function = object / array / boolean

  let columnList = [

    { columnName: getRole, dataType: "function" },
    { columnName: getModule, dataType: "function" },
    { columnName: getSelect, dataType: "function" },
    { columnName: getInsert, dataType: "function" },
    { columnName: getUpdate, dataType: "function" },
    { columnName: getDelete, dataType: "function" }

  ];

    // call fillDataIntoTable function(tableBodyId ,dataList ,editFunction, deleteFunction, viewFunction)
        //  ok this both fillDataIntoTableOne & fillDataIntoTableTwo
        fillDataIntoTableThree(tableBodyPrivilage, privilages, columnList, privilageFormReFill, privilageDelete, privilageView); //these last three should define
        // buttonvisibility default value is true. if not need to visible I can add false before end of paranthase
    
    
        // fillDataIntoTableThree(tableEmployeeBody, employees, columnList,true);
    

  // convert to jquery table
  $('#tablePrivilage').DataTable();

}

// define function
const getRole = (dataOb) => { return dataOb.role_id.name; }
const getModule = (dataOb) => { return dataOb.privilagemodule_id.name; }

const getSelect = (dataOb) => {
  // checking dueto boolean
  if (dataOb.privi_select) {
    return "Granted";
  } else {
    return "Not Granted";
  }
}
const getInsert = (dataOb) => {
  // checking dueto boolean
  if (dataOb.privi_insert) {
    return "Granted";
  } else {
    return "Not Granted";
  }

}

const getUpdate = (dataOb) => {
  // checking dueto boolean
  if (dataOb.privi_update) {
    return "Granted";
  } else {
    return "Not Granted";
  }
}

const getDelete = (dataOb) => {
  // checking dueto boolean
  if (dataOb.privi_delete) {
    return "Granted";
  } else {
    return "Not Granted";
  }
}


const privilageFormReFill = (dataOb, index) => {
  //want form's id of elements for refill
  selectRole.value = JSON.stringify(dataOb.role_id);   //role is added string format. so, should do JSON.stringify
  selectModule.value = JSON.stringify(dataOb.privilagemodule_id);  //module is added string format. so, should do JSON.stringify

  //select,insert,update,delete are come from backend seperately. so we have to check seperately
  if (dataOb.privi_select) {
    checkBoxSelect.checked = true;  // can check
    labelSelect.innerText = "Select Privilage Granted";

  } else {
    checkBoxSelect.checked = false;  // can't check
    labelSelect.innerText = "Select Privilage Not Granted";
  }

  if (dataOb.privi_insert) {
    checkBoxInsert.checked = true;  // can check
    labelInsert.innerText = "Insert Privilage Granted";
  } else {
    checkBoxInsert.checked = false;  // can't check
    labelInsert.innerText = "Insert Privilage Not Granted";
  }

  if (dataOb.privi_update) {
    checkBoxUpdate.checked = true;  // can check
    labelUpdate.innerText = "Update Privilage Granted";
  } else {
    checkBoxUpdate.checked = false;  // can't check
    labelUpdate.innerText = "Update Privilage Not Granted";
  }

  if (dataOb.privi_delete) {
    checkBoxDelete.checked = true;  // can check
    labelDelete.innerText = "Delete Privilage Granted";
  } else {
    checkBoxDelete.checked = false;  // can't check
    labelDelete.innerText = "Delete Privilage Not Granted";
  }

  // if object,array store to variable. it is store in heap. Ram is kept only refference. if same object add two variables, the object keep seperate reffernce , this refference store in memory space in ram.   

  // same parameters assign two variables, dueto if one is changed as as result both are changed
  // 1) dueto js object convert to string
  // 2) string object convert to js object using json 

  // refference is keept by object and get this object convert to string. this is come to ram. again convert to object.this meet new reffernce in heap.
  //when follow twice above way. define as two objects 
  privilage = JSON.parse(JSON.stringify(dataOb));        //for check updates in function of checkFormUpdate
  oldPrivilage = JSON.parse(JSON.stringify(dataOb));      //for check updates in function of checkFormUpdate

   //  when edit button click in table after open collapse
    //  define element
    $("#privilageFormCollapse").collapse("show");

     //set button visibility
   privilageButtonSubmit.style.visibility = "hidden";
   privilageButtonEdit.style.visibility = "visible";
  

}

//define check update function 
const checkFormUpdate = () => {
  let updates = "";
  // check present employee and oldEmployee
  if (privilage != null && oldPrivilage != null) {
    // there are two elements have to check updates (comparisson of old and new)
    if (privilage.role_id.name != oldPrivilage.role_id.name) {
      updates = updates + "Role is changed..! " + oldPrivilage.role_id.name + " into " + privilage.role_id.name + "\n";
    }
    if (privilage.privilagemodule_id.name != oldPrivilage.privilagemodule_id.name) {
      updates = updates + "Module is changed..! " + oldPrivilage.privilagemodule_id.name + " into " + privilage.privilagemodule_id.name + "\n";
    }
    if (privilage.privi_select != oldPrivilage.privi_select) {
      updates = updates + "Select Privilage is changed..! " + oldPrivilage.privi_select + " into " + privilage.privi_select + "\n";
    }
    if (privilage.privi_insert != oldPrivilage.privi_insert) {
      updates = updates + "Insert Privilage is changed..! " + oldPrivilage.privi_insert + " into " + privilage.privi_insert + "\n";
    }
    if (privilage.privi_update != oldPrivilage.privi_update) {
      updates = updates + "Update Privilage is changed..! " + oldPrivilage.privi_update + " into " + privilage.privi_update + "\n";
    }
    if (privilage.privi_delete != oldPrivilage.privi_delete) {
      updates = updates + "Delete Privilage is changed..! " + oldPrivilage.privi_delete + " into " + privilage.privi_delete + "\n";
    }


  }
  return updates;
}

//define function for buttonPrivilageUpdate  === form update
const buttonPrivilageUpdate = () => {
  // need to check form errors
  let errors = checkFormError();     //if have updates and it get
  //errors not exisist 
  if (errors == "") {
    let updates = checkFormUpdate();      //if have updates and it get
    if (updates == "") {       // no updates
      window.alert("Form hasn't any change value...\n");

    } else {
      // neet to get user confirmation
      let userConfirm = window.confirm("Are you sure to update privilage...? \n " + updates);
      // although user confirm
      if (userConfirm) {        //pass boolean
        // if user confirm == call put service for pass data object to backend
                      //getHTTPServiceRequest() is defined in commonFunction
        let putResponse = getHTTPServiceRequest("/privilage/update" , "PUT" , privilage);  //url,method,data object;
        // if data object passed to backend
        if (putResponse == "OK") {
          alert("Update Successfully...!");
          refreshPrivilageForm();
          //  when submit button click in form after close collapse
          $("#privilageFormCollapse").collapse("hide");
          refreshPrivilageTable();
        } else {
          window.alert("Faild to update form has following error...\n" + putResponse);
        }

      }
    }
  } else {
    window.alert("Form has following Error...\n" + errors);      //errors exisist. so this error is shown 
  }
}


// Table row delete

//function define for delete privilage record
//  dataOb = represent this all value of relevent row
// index = identify which row is deleted
const privilageDelete = (dataOb, index) => {          //pass dataOb and index from deleteFunction()

  // errors not exisist
  // need to user confirmation
  let userConfirm = window.confirm("Are you sure to delete following privilage...? \n" +
    "\n Role : " + dataOb.role_id.name +                     //get displayed property
    "\n Module : " + dataOb.privilagemodule_id.name);                    //get displayed property

  // whether check user confirm or not 
  if (userConfirm) {                 //pass boolean
    // if user confirm == call delete service for pass data object to backend
                //getHTTPServiceRequest() is defined in commonFunction
    let serviceResponse = getHTTPServiceRequest("/privilage/delete" , "DELETE" , dataOb);  //url,method,data object
    // if data object passed to backend;
    if (serviceResponse == "OK") {
      window.alert("Delete Successfully...!");
      // object save database
      //  only refresh table
      refreshPrivilageTable();
       //  when submit button click in form after close collapse
       $("#privilageFormCollapse").collapse("hide");


    }
    // if data object not pass to backend it hasn't problem
    else {
      window.alert("Failed to Delete, has follwing error....! \n" + serviceResponse);

    }
  }
}



// Table row view/print

//function define for view privilage record
//  dataOb = represent this all value of relevent row
// index = identify which row is deleted
const privilageView = (dataOb, index) => {
  //create a object. it's identified newwindow. window is a variable and open a window
  let newWindow = window.open();
  //add a document to window and write

  let printView = '<html>' +
    '<head><link rel="stylesheet" href="resources/bootstrap-5.2.3-dist/css/bootstrap.min.css"><title>Tharindu Creation</title></head>' +
    '<body><h3>Privilege Details</h3>' +
    '<table class="table table-hover w-50 bg-info">' +
    '<tr><th> Role: </th><td>' + dataOb.role_id.name + '</td></tr>' +
    '<tr><th> Module : </th><td>' + dataOb.privilagemodule_id.name + '</td></tr>' +
    '<tr><th> Select : </th><td>' + getSelect(dataOb) + '</td></tr>' +
    '<tr><th> Insert : </th><td>' + getInsert(dataOb) + '</td></tr>' +
    '<tr><th> Update : </th><td>' + getUpdate(dataOb) + '</td></tr>' +
    '<tr><th> Delete : </th><td>' + getDelete(dataOb) + '</td></tr>' +
    '</table>' +
    '</body>' +
    '</html>';
  newWindow.document.write(printView);

  //the window is stopped,printed and closed after 500 miliseconds
  setTimeout(() => {
    newWindow.stop();  //The window stops loading  ---> window eka load wiima nathara karanawa
    newWindow.print(); //The Print window opens    ---->print karana eka open wei
    newWindow.close(); //when closed the window after tab is closed
  }, 500)


}


//define a function for checkFormError
const checkFormError = () => {
  //errors not exisist 
  let errors = "";
  if (privilage.role_id == null) {
    errors = errors + "Please Select Role...!\n";
  }
  if (privilage.privilagemodule_id == null) {
    errors = errors + "Please Select Module...!\n";
  }

  //check boxeses have a default value. so here isn't mentionned checkboxeses
  return errors;
}

//define a function for form submit
const buttonPrivilageSubmit = () => {
  // need to check errors
  let errors = checkFormError();     //if have errors and it get
  if (errors == "") {     // no errors
    let userConfirm = window.confirm("Are you sure to submit privilage details" +
      "\n Role is   : " + privilage.role_id.name +    //privilage is the object (js)
      "\n Module is : " + privilage.privilagemodule_id.name +  //privilage is the object (js)
      "\n Select is : " + getSelect(privilage) +      //getSelect is defined function, object pass to the function
      "\n Insert is : " + getInsert(privilage) +
      "\n Update is : " + getUpdate(privilage) +
      "\n Delete is : " + getDelete(privilage)
    );
    //get user confirm message (no errors)
    if (userConfirm) {  // after user confirm
      // if user confirm == call post service for pass data object to backend
                   //getHTTPServiceRequest() is defined in commonFunction
      let postResponse = getHTTPServiceRequest("/privilage/insert" , "POST" , privilage);  //url,method,data object
      // if data object passed to backend
      if (postResponse == "OK") {
        window.alert("Save Successfully");
        //  only refresh form
        refreshPrivilageForm();
        //  only refresh table
        refreshPrivilageTable();
        //  when submit button click in form after close collapse
        $("#privilageFormCollapse").collapse("hide");
      } else {
        alert("Faild to submit has following Error....\n" + postResponse)    //if occure error in server. so, this message is displayed
      }

    }
  } else {
    alert("Form has follwing Errors....\n" + errors)    //errors have in form. So, display this message
  }
}

