
// after browser refresh, just table is refresh

// after submit, just only table area is refresh
// after update, just only table area is refresh
// after delete, just only table area is refresh

// browser load event
// dueto use window event, we can link js file head or body 
window.addEventListener("load", () => {
    console.log("browser load Event");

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

    // remove js validation colour
    setDefualt([textFullName,
        textCallingName, textNic, radioMale, radioFemale, dateDate, emailEmail, selectCivilStatus, selectDesignation, selectStatus, textMobileNo, textLandNo, textareaNote]);

    const designations = [
        { id: 1, name: "Manager" },
        { id: 2, name: "Cashier" },
        { id: 3, name: "As-Manager" },
        { id: 4, name: "Owner" }
    ];

    const employeeStatuses = [
        { id: 1, status: "Working" },
        { id: 2, status: "Resing" },
        { id: 3, status: "Removed" }
    ];


    fillDropDown(selectDesignation, "Select Designation", designations, "name");

    fillDropDown(selectStatus, "Select Employee Status", employeeStatuses, "status");


}

// refresh table area
// create a function dueto refresh table area submit,update,delete 

const refreshEmployeeTable = () => {

    let employees = [
        { id: 1, fullname: "Chamudi Navodya", callingname: "Chamudi", mobile: "0768678689", nic: "200150401418", dob: "2001-01-04", gender: "Female", email: "chamudi.nc@gmail.com", civilstatus: "Single", designation_id: { id: 1, name: "manager" }, employeeStatuses_id: { id: 1, status: "working" } },

        { id: 2, fullname: "Iresha Gangani", callingname: "gangani", mobile: "0718678689", nic: "985040141v", dob: "1998-03-15", gender: "Female", email: "gangani@gmail.com", civilstatus: "Married", designation_id: { id: 2, name: "As-manager" }, employeeStatuses_id: { id: 2, status: "Resing" } },

        { id: 3, fullname: "Rusiru Navanjana", callingname: "Rusiru", mobile: "0788678689", nic: "995040141v", dob: "1999-06-04", gender: "Male", email: "Rusiru@gmail.com", civilstatus: "Single", designation_id: { id: 3, name: "Cashier" }, employeeStatuses_id: { id: 3, status: "Removed" } },

        { id: 4, fullname: "Rashmi Sawubagya", callingname: "rashmi", mobile: "0715678689", nic: "965040141v", dob: "1996-04-12", gender: "Female", email: "Rashmi@gmail.com", civilstatus: "Single", designation_id: { id: 4, name: "Owner" }, employeeStatuses_id: { id: 4, status: "working" } }


    ];


    // data types
    // string  = string / date / number
    // function = object / array / boolean
    let columnList = [
        { columnName: "fullname", dataType: "string" },
        { columnName: "nic", dataType: "string" },
        { columnName: "mobile", dataType: "string" },
        { columnName: "dob", dataType: "string" },
        { columnName: getgender, dataType: "function" },
        { columnName: getBirthYear, dataType: "function" },
        { columnName: getDesignation, dataType: "function" }, // function name use for columnName. designation is object. so dataType is function
        { columnName: getEmployeeStatus, dataType: "function" }
    ];


    // call fillDataIntoTable function(tableBodyId ,dataList ,editFunction, deleteFunction, viewFunction)
        //  ok this both fillDataIntoTableOne & fillDataIntoTableTwo
    fillDataIntoTableThree(tableEmployeeBody, employees, columnList, employeeEdit, employeeDelete, employeeView); //these last three should define
    // buttonvisibility default value is true. if not need to visible I can add false before end of paranthase


    // fillDataIntoTableThree(tableEmployeeBody, employees, columnList,true);

    // this option use after fill data into table
    //identify table in jQuery and call function of DataTable 
    $('#tableEmployee').DataTable();

}

// define function
// call columnName and pass to it dataOb
const getDesignation = (dataOb) => {
    return dataOb.designation_id.name;
}


const getEmployeeStatus = (dataOb) => {

    //if value is equale to working
    if (dataOb.employeeStatuses_id.status == "working") {
        //if value is equale to working it should background color is green and p-2   
        return "<p class ='p-2 bg-success fw-bold text-center'>" + dataOb.employeeStatuses_id.status;
    }

    //if value is equale to Resing
    if (dataOb.employeeStatuses_id.status == "Resing") {
        //if value is equale to Resing it should background color is yellow and p-2   
        return "<p class ='p-2 bg-warning fw-bold text-center'>" + dataOb.employeeStatuses_id.status;
    }

    //if value is equale to Removed
    if (dataOb.employeeStatuses_id.status == "Removed") {
        //if value is equale to Removed it should background color is red and p-2   
        return "<p class ='p-2 bg-danger fw-bold text-center'>" + dataOb.employeeStatuses_id.status;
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


const employeeEdit = (dataOb, index) => {
    console.log("Edit", dataOb, index);
    // just edit button click row is coloured orange
    // tableEmployeeBody.children[index].style.backgroundColor = "orange";

    // need to check form errors
    //  if have errors and it get
    let errors = checkFormError();
    if (errors == "") {
        //  need to check form updates
        let updates = checkFormUpdate();
        if (updates == "") {
            window.alert("Form hasn't any updates");
        } else {
            // need to get user confirmation

            let userConfirm = window.confirm("Are you sure to update following changes. \n" + updates);
            // if confirm user
            if (userConfirm) {
                // if user confirm == call put service for pass data object to backend
                let putResponse = "OK";
                // if data object passed to backend
                if (putResponse == "OK") {
                    window.alert("Update Successfully....!");
                    // object save database
                    //  only refresh table
                    refreshEmployeeTable();
                    //  only refresh form
                    refreshEmployeeForm();

                } else {
                    window.alert("Failed to update....!" + putResponse);
                }

            }
        }
    } else {
        window.alert("Form has following error \n" + errors);
    }


    textFullName.value = dataOb.fullname;
    textCallingName.value = dataOb.callingname;
    // when click edit button, but pass one option. so want to get all of fullnameparts 
    let fullNameParts = textFullName.value.split();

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

    textNic.value = dataOb.nic

    // gender are two elements. so should check 
    if (dataOb.gender == "Male") {
        radioMale.checked = true;
    } else {
        radioFemale.checked = true;
    }



    dateDate.value = dataOb.dob;
    emailEmail.value = dataOb.email
    selectCivilStatus.value = dataOb.civilstatus; //this is static. so set default
    // this is dynamic. so values have as object dueto 
    selectDesignation.value = JSON.stringify(dataOb.designation_id);
    selectStatus.value = JSON.stringify(dataOb.employeeStatuses_id);
    textMobileNo.value = dataOb.mobile;

    // these are optional dueto check 
    if (dataOb.land == null) {
        textLandNo.value = "";
    } else {
        textLandNo.value = dataOb.land;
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
        "\n Employee Nic : " + dataOb.nic +
        "\n Employee Email : " + dataOb.email +
        "\n Employee Civil Status : " + dataOb.civilstatus +
        "\n Employee Designation : " + dataOb.designation_id.name       //get displayed property
    );

    // whether check user confirm or not 
    if (userConfirm) {        //pass boolean
        // if user confirm == call post service for pass data object to backend
        let deleteResponse = "OK";
        // if data object passed to backend
        if (deleteResponse == "OK") {
            window.alert("Delete Successfully");
            // object save database
            //  only refresh table
            refreshEmployeeTable();
            //  only refresh form
            refreshEmployeeForm();
        } else {
            // if data object not pass to backend it hasn't problem
            window.alert("Failed to Submit \n" + postResponse);
        }

    }


}
// define function for view/print employee record
//  dataOb = represent this all value of relevent row
// index = identify which row is viewed
const employeeView = (dataOb, index) => {
    console.log("View", dataOb, index);




    // option 2

    tdEmployeeFullName.innerText = dataOb.fullname;
    tdEmployeeCallingName.innerText = dataOb.callingname;
    tdEmployeeNic.innerText = dataOb.nic;

    // open model
    $("#employeeModalView").modal("show");


}

// define print function in modal
const buttonPrintRow = () => {

    // open a new tab from exisisting place
    let newWindow = window.open();
    //  change name in browser using js 
    let printView = "<head><title>Employee Management</title><link rel='stylesheet' href='resources/bootstrap-5.2.3-dist/css/bootstrap.min.css'></head>" + "<body>" + employeTableView.outerHTML + "</body>";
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
    if (employee.civilstatus == null) {
        errors = errors + "Please Select Civil Status ...! \n";
    }
    // designation is object dueto set direct property 
    if (employee.designation_id == null) {
        errors = errors + "Please Select Designation ...! \n";
    }
    // status is object dueto set direct property 
    if (employee.employeeStatuses_id == null) {
        errors = errors + "Please Enter Status ...! \n";
    }
    if (employee.mobile == null) {
        errors = errors + "Please Enter Mobile ...! \n";
    }
    // if (employee.address == null) {
    //     errors = errors + "Please Enter Address ...! \n";
    // }


    return errors;
}

// employee form submit event function
const buttonEmployeeSubmit = () => {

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
            "\n Employee Designation : " + employee.designation_id.name +     //get displayed property
            "\n Employee Status : " + employee.employeestatus_id.name +
            "\n Employee Mobile : " + employee.mobileno +
            "\n Employee Land : " + employee.landno +
            "\n Employee Address : " + employee.address +
            "\n Employee Note : " + employee.note 
            
        );

        // whether check user confirm or not 
        if (userConfirm) {        //pass boolean
            // if user confirm == call post service for pass data object to backend
            let postResponse = "OK";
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

        if (employee.designation_id.name != oldEmployee.designation_id.name) {
            updates = updates + "Designation is changed..! " + oldEmployee.designation_id.name + " into " + employee.designation_id.name + "\n";
        }
        if (employee.employeeStatuses_id.status != oldEmployee.employeeStatuses_id.status) {
            updates = updates + "Status is changed..! " + oldEmployee.employeeStatuses_id.status + " into " + employee.employeeStatuses_id.status + "\n";
        }
        if (employee.mobile != oldEmployee.mobile) {
            updates = updates + "Mobile is changed..! " + oldEmployee.mobile + " into " + employee.mobile + "\n";
        }
        if (employee.land != oldEmployee.land) {
            updates = updates + "Land is changed..! " + oldEmployee.land + " into " + employee.land + "\n";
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

                let putResponse = "OK";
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
