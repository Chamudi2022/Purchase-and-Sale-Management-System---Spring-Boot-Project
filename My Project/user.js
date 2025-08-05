// after browser refresh, just table is refresh

// after submit, just only table area is refresh
// after update, just only table area is refresh
// after delete, just only table area is refresh

// browser load event
// dueto use window event, we can link js file head or body 
window.addEventListener("load", () => {
    // console.log("browser load Event");
 
     // enabled tooltip
     $('[data-bs-toggle="tooltip"]').tooltip();
 
     // fillDataIntoTableThree in tablecommon.js
     // when table load, stopping button dispaly
     buttonModify.style.display = "none";
 
     refreshUserTable();
     refreshUserForm();
 
 
 
 });

 // refresh form
const refreshUserForm = () => {

    //1 create global object
    // reason ==  2 define properties in created object (in validation)
    //  3 if value is valid and create property and value set to property within object (in validation)

    user = new Object();

    // should clean text element
    formUser.reset();

    // remove js validation colour
    setDefualt([selectEmployee,textUserName,passwordPassword,repasswordPassword,emailEmail,divRoles,textareaNote]);

    //set button visibility
    userButtonSubmit.style.visibility = "visible";
    userButtonEdit.style.visibility = "hidden";


}

// refresh table area
// create a function dueto refresh table area submit,update,delete 

const refreshUserTable = () => {

    //taking data to user --  function is defined under commonFunction     
   let users =  getServiceRequest('/user/alldata'); ;
    // reciving data from db to frontend
   
  

   // data types
   // string  = string / date / number
   // function = object / array / boolean
   let columnList = [
       {columnName: getEmployee, dataType: "function" },
       { columnName: "username", dataType: "string" },
       { columnName: "email", dataType: "string" },
       { columnName: getRole, dataType: "function" },
       { columnName: getUserStatus, dataType: "function" },  // function name use for columnName. designation is object. so dataType is function

   ];


   // call fillDataIntoTable function(tableBodyId ,dataList ,editFunction, deleteFunction, viewFunction)
       //  ok this both fillDataIntoTableOne & fillDataIntoTableTwo
   fillDataIntoTableThree(tableUserBody, users, columnList, userEdit, userDelete, userView); //these last three should define
   // buttonvisibility default value is true. if not need to visible I can add false before end of paranthase


   // fillDataIntoTableThree(tableUserBody, users, columnList,true);

   // this option use after fill data into table
   //identify table in jQuery and call function of DataTable 
   $('#tableUser').DataTable();

}

// define function
// call columnName and pass to it dataOb
const getEmployee = (dataOb) => {
    return dataOb.employee_id.name;
}

// define function
// call columnName and pass to it dataOb
const getRole = (dataOb) => {
    //return dataOb..name;
}








