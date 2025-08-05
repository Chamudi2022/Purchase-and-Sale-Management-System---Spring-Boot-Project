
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

    refreshEmployeeTable();
    refreshEmployeeForm();



});


// refresh form
const refreshEmployeeForm = () => {

    //1 create global object
    // reason ==  2 define properties in created object (in validation)
    //  3 if value is valid and create property and value set to property within object (in validation)

    employee = new Object();

    // should clean text element
    formEmployee.reset();

    //form eka submit karata passe photo eka clean wiya yuthui
    imgEmpPhotoPreview.src = "images/glass glue.jpg";

    // remove js validation colour
    setDefualt([textFullName,
        textCallingName, textNic, radioMale, radioFemale, dateDate, emailEmail, selectCivilStatus, selectDesignation, selectStatus, textMobileNo, textLandNo, textareaAddress]);


    selectStatus.style.border = "3px dashed green";

    //set button visibility
    employeeButtonSubmit.style.visibility = "visible";
    employeeButtonEdit.style.visibility = "hidden";



    //taking data to designation --  function is defined under commonFunction     
    let designations = getServiceRequest('/designation/alldata');
    // reciving data from db to frontend - common function


    //taking data to employeeStatuses --  function is defined under commonFunction    
    const employeeStatuses = getServiceRequest('employeestatus/alldata');
    // reciving data from db to frontend


    fillDropDown(selectDesignation, "Select Designation", designations, "name");

    fillDropDown(selectStatus, "Select Employee Status", employeeStatuses, "name");
    selectStatus.value = JSON.stringify(employeeStatuses[0]); //selected value eka ganne string walin. emanisa JSON.stringify kare
    //value is binded to object
    employee.employeestatus_id = JSON.parse(selectStatus.value);


}

// refresh table area
// create a function dueto refresh table area submit,update,delete 

const refreshEmployeeTable = () => {

    //taking data to employee --  function is defined under commonFunction     
    let employees = getServiceRequest('/employee/alldata');
    // reciving data from db to frontend



    // data types
    // string  = string / date / number
    // function = object / array / boolean
    let columnList = [
        { columnName: "fullname", dataType: "string" },
        { columnName: "nic", dataType: "string" },
        { columnName: "mobileno", dataType: "string" },
        { columnName: "dob", dataType: "string" },
        { columnName: getgender, dataType: "function" },
        { columnName: getBirthYear, dataType: "function" },
        { columnName: getDesignation, dataType: "function" }, // function name use for columnName. designation is object. so dataType is function
        { columnName: "emp_photo", dataType: "image-array" },
        { columnName: getEmployeeStatus, dataType: "function" }
    ];


    // call fillDataIntoTable function(tableBodyId ,dataList ,editFunction, deleteFunction, viewFunction)
    //  ok this both fillDataIntoTableOne & fillDataIntoTableTwo
    fillDataIntoTableThree(tableEmployeeBody, employees, columnList, employeeEdit, employeeDelete, employeeView); //these last three should define
    // buttonvisibility default value is true. if not need to visible I can add false before end of paranthase

    for (const index in employees) {

        //condition ekak nathiwa button ekak disable or remove kirima
        //table bodye thiyena children index one by one ganima. lastChild walin ganne hama row ekema last childwa ganne,children[0] walin ganne hama row ekakama 1st child

            //tableEmployeeBody.children[index].lastChild.children[0].classList.add("d-none");
        //classList.add("d-none") yanu button remove we.
           //tableEmployeeBody.children[index].lastChild.children[0].disabled = "disabled";
        //disabled = "disabled" yanu button disable we.

         //condition ekak sahithawa button ekak disable or remove kirima
         if (employees[index].employeestatus_id.name == "Removed") { //employee status eka removed nam,
             tableEmployeeBody.children[index].lastChild.children[0].disabled = "disabled";
             //table bodye thiyena children index one by one ganima. lastChild walin ganne hama row ekema last childwa ganne,children[0] walin ganne hama row ekakama 1st child
         }
    }


    // fillDataIntoTableThree(tableEmployeeBody, employees, columnList,true);

    // this option use after fill data into table
    //identify table in jQuery and call function of DataTable 
    $('#tableEmployee').DataTable();

}

// define function
// call columnName and pass to it dataOb
const getDesignation = (dataOb) => {
    return dataOb.employeedesignation_id.name;
}


const getEmployeeStatus = (dataOb) => {

    //if value is equale to working
    if (dataOb.employeestatus_id.name == "Working") {
        //if value is equale to working it should background color is green and p-2   
        return "<p class ='p-2 bg-success fw-bold text-center'>" + dataOb.employeestatus_id.name;
    }

    //if value is equale to Resing
    if (dataOb.employeestatus_id.name == "Resign") {
        //if value is equale to Resing it should background color is yellow and p-2   
        return "<p class ='p-2 bg-warning fw-bold text-center'>" + dataOb.employeestatus_id.name;
    }

    //if value is equale to Removed
    if (dataOb.employeestatus_id.name == "Removed") {
        //if value is equale to Removed it should background color is red and p-2   
        return "<p class ='p-2 bg-danger fw-bold text-center'>" + dataOb.employeestatus_id.name;
    }
}

const getBirthYear = (dataOb) => {
    // create Date object and take dataOb and it has inside dob. finally get Year using getFullYear()
    return new Date(dataOb.dob).getFullYear();

}

const getgender = (dataOb) => {
    if (dataOb.gender == "Male") {
        return "<i class='fa-solid fa-person fa-beat-fade fa-2xl' style='color: #1a8ae0;'></i>" + dataOb.gender;
    }
    else {
        return "<i class='fa-solid fa-person fa-beat-fade fa-2xl' style='color:rgb(224, 26, 158);'></i>" + dataOb.gender;
    }
}

// define function for edit employee record
//  dataOb = represent this all value of relevent row
// index = identify which row is edited


//edit = form
// function define for employee refill
const employeeEdit = (dataOb, index) => {


    //set button visibility
    employeeButtonSubmit.style.visibility = "hidden";
    employeeButtonEdit.style.visibility = "visible";

    //direct set for text element
    textFullName.value = dataOb.fullname;
    textCallingName.value = dataOb.callingname;
    // when click edit button, but pass one option. so want to get all of fullnameparts 
    let fullNameParts = textFullName.value.split();

    //creating dynamic element
    // due to datalist
    fullNameParts.forEach(element => {
        // create option tag
        let option = document.createElement("option");
        option.value = element;
        // length of element greater than two. then display value
        if (element.length > 2) {
            //  child append to parent
            datalistCallingName.appendChild(option);
        }
    });


    //direct set for text element
    textNic.value = dataOb.nic

    // gender are two elements. so should check 
    if (dataOb.gender == "Male") {
        radioMale.checked = true;
    } else {
        radioFemale.checked = true;
    }


    //direct set for text element
    dateDate.value = dataOb.dob;
    //direct set for text element
    emailEmail.value = dataOb.email
    selectCivilStatus.value = dataOb.civilstatus; //this is static. so set default
    // this is dynamic. so values have as object dueto 
    selectDesignation.value = JSON.stringify(dataOb.employeedesignation_id);
    selectStatus.value = JSON.stringify(dataOb.employeestatus_id);
    textMobileNo.value = dataOb.mobileno;
    textareaAddress.value = dataOb.address

    // these are optional dueto check 
    if (dataOb.land == null) {
        textLandNo.value = "";
    } else {
        textLandNo.value = dataOb.land;
    }

    // // these are optional dueto check 
    // if (dataOb.note == null) {
    //     textareaNote.value = "";
    // } else {
    //     textareaNote.value = dataOb.note;
    // }


    //reset the photo
    //photo eka optional nisa if else baluwe
    if (dataOb.emp_photo != null) {  //employee photo eka null nowenam
        imgEmpPhotoPreview.src = atob(dataOb.emp_photo);  //atob use karala photo eka reset kirima
    } else {
        imgEmpPhotoPreview.src = "images/employee.jpeg";
    }


    // if object,array store to variable. it is store in heap. Ram is kept only refference. if same object add two variables, the object keep seperate reffernce , this refference store in memory space in ram.   

    // same parameters assign two variables, dueto if one is changed as as result both are changed
    // 1) dueto js object convert to string
    // 2) string object convert to js object using json 


    // refference is keept by object and get this object convert to string. this is come to ram. again convert to object.this meet new reffernce in heap.
    //when follow twice above way. define as two objects 
    employee = JSON.parse(JSON.stringify(dataOb));
    oldEmployee = JSON.parse(JSON.stringify(dataOb));



    //  when edit button click in table after open collapse
    //  define element
    $("#employeeFormCollapse").collapse("show");

}



// define function for delete employee record
//  dataOb = represent this all value of relevent row
// index = identify which row is deleted
const employeeDelete = (dataOb, index) => {       //pass dataOb and index from deleteFunction()
    console.log("Delete", dataOb, index);

    // errors not exisist
    // need to user confirmation
    let userConfirm = window.confirm("Are You Sure to delete Following Employee..?" +
        // add details of employee
        "\n Employee Full Name : " + dataOb.fullname +      //direect pass dataOb
        "\n Employee Calling Name : " + dataOb.callingname +
        "\n Employee Nic : " + dataOb.nic +
        "\n Employee Gender : " + dataOb.gender +
        "\n Employee DOB : " + dataOb.dob +
        "\n Employee Email : " + dataOb.email +
        "\n Employee Civil Status : " + dataOb.civilstatus +
        "\n Employee Designation : " + dataOb.employeedesignation_id.name +     //get displayed property
        "\n Employee Employee Status : " + dataOb.employeestatus_id.name +
        "\n Employee Mobile : " + dataOb.mobileno +
        "\n Employee Land : " + dataOb.landno +
        "\n Employee Address : " + dataOb.address 
        // "\n Employee Note : " + dataOb.note

    );

    // whether check user confirm or not 
    if (userConfirm) {        //pass boolean
        // if user confirm == call post service for pass data object to backend
        //getHTTPServiceRequest() is defined in commonFunction
        let deleteResponse = getHTTPServiceRequest("/employee/delete", "DELETE", dataOb); //url,method,data object   -- dataOb awe udin pass karala thiyenne dataOb nisa 
        // if data object passed to backend
        if (deleteResponse == "OK") {

            window.alert("Delete Successfully");
            // object save database
            //  only refresh table
            refreshEmployeeTable();
            //  only refresh form
            refreshEmployeeForm();
            //  when submit button click in form after close collapse
            $("#employeeFormCollapse").collapse("hide");

        } else {
            // if data object not pass to backend it hasn't problem
            window.alert("Failed to Submit \n" + deleteResponse);
        }

    }

}

// define function for view/print employee record
//  dataOb = represent this all value of relevent row
// index = identify which row is viewed
const employeeView = (dataOb, index) => {
    console.log("View", dataOb, index);


    // option 2

    tdEmployeeNo.innerText = dataOb.employeeno;
    tdEmployeeFullName.innerText = dataOb.fullname;
    tdEmployeeCallingName.innerText = dataOb.callingname;
    tdEmployeeMobile.innerText = dataOb.mobileno;
    tdEmployeeDob.innerText = dataOb.dob;
    tdEmployeeAddress.innerText = dataOb.address;
    tdEmployeeEmail.innerText = dataOb.email;
    tdEmployeeNic.innerText = dataOb.nic;
    tdEmployeStatus.innerText = dataOb.employeestatus_id.name;
    tdemployeedesignation.innerText = dataOb.employeedesignation_id.name;

    // open model
    $("#employeeModalView").modal("show");


}

// define print function in modal
const buttonPrintRow = () => {

    // open a new tab from exisisting place
    let newWindow = window.open();
    //  change name in browser using js 
    let printView = "<head><title>Employee Management</title><link rel='stylesheet' href='bootstrap-5.2.3-dist/css/bootstrap.min.css'></head>" + "<body>" + employeTableView.outerHTML + "</body>";
    newWindow.document.write(printView);

    // display print table 1500ms of time
    setInterval(() => {          //arrow function
        //   after 1500ms
        //   stop
        newWindow.stop();
        // print
        newWindow.print();
        // close  == when click cancel button auto redirect employee table
        newWindow.close();

    }, 1500)


}


// function define
const checkFormError = () => {
    // need to check all required properties
    let errors = "";

    if (employee.fullname == null) {
        errors = errors + "Please Enter Full Name ...! \n";
    }
    if (employee.callingname == null) {
        errors = errors + "Please Enter Calling Name ...! \n";
    }
    if (employee.nic == null) {
        errors = errors + "Please Enter Nic ...! \n";
    }

    if (employee.gender == null) {
        errors = errors + "Please Select Gender ...! \n";
    }
    if (employee.dob == null) {
        errors = errors + "Please Select DOB ...! \n";
    }
    if (employee.email == null) {
        errors = errors + "Please Select Email ...! \n";
    }
    if (employee.civilstatus == null) {  //employee civilstatus null nam, exisiting errors thiyenawanam concate karanawa string new line ekak daala errors kiyana variable ekata assigin karanawa.
        errors = errors + "Please Select Civil Status ...! \n";
    }
    // designation is object dueto set direct property 
    if (employee.employeedesignation_id == null) {
        errors = errors + "Please Select Designation ...! \n";
    }
    // status is object dueto set direct property 
    if (employee.employeestatus_id == null) {
        errors = errors + "Please Select Status ...! \n";
    }
    if (employee.mobileno == null) {
        errors = errors + "Please Enter Mobile No ...! \n";
    }
    if (employee.address == null) {
        errors = errors + "Please Enter Address ...! \n";
    }



    return errors; //errors thiyenawanam errors return karanawa. errors nathnam sring return karanawa   359  let errors = "";
}

// employee form submit event function
const buttonEmployeeSubmit = () => {
    console.log(employee); //employee is object in frontend

    // check form error for required element
    //  return error here
    let errors = checkFormError();
    if (errors == "") {
        // errors not exisist
        // need to user confirmation
        let userConfirm = window.confirm("Are You Sure to add Following Employee..?" +
            // add details of employee
            "\n Employee Full Name : " + employee.fullname +
            "\n Employee Calling Name : " + employee.callingname +
            "\n Employee Nic : " + employee.nic +
            "\n Employee Gender : " + employee.gender +
            "\n Employee DOB : " + employee.dob +
            "\n Employee Email : " + employee.email +
            "\n Employee Civil Status : " + employee.civilstatus +
            "\n Employee Designation : " + employee.employeedesignation_id.name +     //get displayed property
            "\n Employee Status : " + employee.employeestatus_id.name +
            "\n Employee Mobile : " + employee.mobileno +
            "\n Employee Address : " + employee.address

        );

        // whether check user confirm or not 
        if (userConfirm) {        //pass boolean
            // if user confirm == call post service for pass data object to backend
            //getHTTPServiceRequest() is defined in commonFunction
            let postResponse = getHTTPServiceRequest("/employee/insert", "POST", employee); //url,method,data object
            // if data object passed to backend
            if (postResponse == "OK") {
                window.alert("Save Successfully");
                // object save database
                //  only refresh table
                refreshEmployeeTable();
                //  only refresh form
                refreshEmployeeForm();
                //  when submit button click in form after close collapse
                $("#employeeFormCollapse").collapse("hide");

            } else {
                // if data object not pass to backend it hasn't problem
                window.alert("Failed to Submit \n" + postResponse);
            }

        }

    } else {
        window.alert("Form has following error \n" + errors);

    }


}



// define function
const checkFormUpdate = () => {
    let updates = "";

    // check present employee and oldEmployee
    if (employee != null && oldEmployee != null) {
        // there are two elements have to check updates (comparisson of old and new)
        if (employee.fullname != oldEmployee.fullname) {
            updates = updates + "Full Name is changed..! " + oldEmployee.fullname + " into " + employee.fullname + "\n";
        }
        if (employee.callingname != oldEmployee.callingname) {
            updates = updates + "Calling Name is changed..! " + oldEmployee.callingname + " into " + employee.callingname + "\n";
        }
        if (employee.nic != oldEmployee.nic) {
            updates = updates + "Nic is changed..! " + oldEmployee.nic + " into " + employee.nic + "\n";
        }
        if (employee.gender != oldEmployee.gender) {
            updates = updates + "Gender is changed..! " + oldEmployee.gender + " into " + employee.gender + "\n";
        }
        if (employee.dob != oldEmployee.dob) {
            updates = updates + "DOB is changed..! " + oldEmployee.dob + " into " + employee.dob + "\n";
        }
        if (employee.email != oldEmployee.email) {
            updates = updates + "Email is changed..! " + oldEmployee.email + " into " + employee.email + "\n";
        }
        if (employee.civilstatus != oldEmployee.civilstatus) {
            updates = updates + "Civil Status is changed..! " + oldEmployee.civilstatus + " into " + employee.civilstatus + "\n";
        }

        if (employee.employeedesignation_id.name != oldEmployee.employeedesignation_id.name) {
            updates = updates + "Designation is changed..! " + oldEmployee.employeedesignation_id.name + " into " + employee.employeedesignation_id.name + "\n";
        }
        if (employee.employeestatus_id.name != oldEmployee.employeestatus_id.name) {
            updates = updates + "Status is changed..! " + oldEmployee.employeestatus_id.name + " into " + employee.employeestatus_id.name + "\n";
        }
        if (employee.mobileno != oldEmployee.mobileno) {
            updates = updates + "Mobile is changed..! " + oldEmployee.mobileno + " into " + employee.mobileno + "\n";
        }
        if (employee.landno != oldEmployee.landno) {
            updates = updates + "Land is changed..! " + oldEmployee.landno + " into " + employee.landno + "\n";
        }
        if (employee.address != oldEmployee.address) {
            updates = updates + "Address is changed..! " + oldEmployee.address + " into " + employee.address + "\n";
        }
        // if (employee.note != oldEmployee.note) {
        //     updates = updates + "Note is changed..! " + oldEmployee.note + " into " + employee.note + "\n";
        // }
        if (employee.emp_photo != oldEmployee.emp_photo) {
            updates = updates + "Photo is changed..! " + oldEmployee.emp_photo + " into " + employee.emp_photo + "\n";
        }

    }


    return updates;
}

// employee form update event function
const buttonEmployeeEdit = () => {


    // need to check form errors
    let errors = checkFormError();  //if have errors and it get
    //errors not exisist 
    if (errors == "") {
        // need to check form update
        let updates = checkFormUpdate();    //if have updates and it get
        if (updates == "") {
            // no updates
            window.alert("Form hasn't any changes \n");


        } else {
            // neet to get user confirmation
            let userConfirm = window.confirm("Are you sure to update following changes \n" + updates);
            // although user confirm
            if (userConfirm) {     //pass boolean
                // if user confirm == call put service for pass data object to backend


                //getHTTPServiceRequest() is defined in commonFunction
                let putResponse = getHTTPServiceRequest("/employee/update", "PUT", employee); //url,method,data object;
                // if data object passed to backend
                if (putResponse == "OK") {
                    window.alert("Update Successfully......!")
                    refreshEmployeeForm();
                    //  when submit button click in form after close collapse
                    $("#employeeFormCollapse").collapse("hide");

                    refreshEmployeeTable();
                }
            } else {
                window.alert("Failed to Update......!" + putResponse);
            }
        }
    } else {
        window.alert("Form has following error \n" + errors);
    }
}


// we create Object. it is employee so assign dataOb to employee  (end of employeeEdit)
