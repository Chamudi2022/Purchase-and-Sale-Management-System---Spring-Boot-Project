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
    user.roles = new Array(); //each user object has data object in user/findAll
    oldUser = null; //when refresh the form, should oldUser null.

    // should clean text element
    formUser.reset();

    // remove js validation colour
    setDefualt([selectEmployee, textUserName, passwordPassword, repasswordPassword, emailEmail]);

    //set button visibility
    userButtonSubmit.style.visibility = "visible";
    userButtonEdit.style.visibility = "hidden";

    //getServiceRequest("/employee/alldata") is calling a function named getServiceRequest and passing the string "/employee/alldata" as an argument. and these values assign to employees
    let employees = getServiceRequest("/employee/listwithoutuseraccount");
    fillDropDown(selectEmployee, "Select Employee", employees, "fullname"); // define function for fill data into dropdown(elementId , dispalymessage , datalistname , displaypropertyname-- employee's property)

    checkBoxUserStatus.checked = "checked";  //checking the checkbox
    labelUserStatus.innerText = "User Account is Activated";  //changing label
    user.status = true; //if have the auto set value, so changing property of object. db eken property name eka ganne. boolean nisa true


    //getServiceRequest("role/alldata") is calling a function named getServiceRequest and passing the string "/role/alldata" as an argument. and these values assign to roles
    let roles = getServiceRequest("/role/listwithoutadmin");

    //Select the parent container. Selects the <div> element with the ID "divRoles" from the HTML document.
    let divRole = document.querySelector("#divRoles");
    divRole.innerHTML = ""  //cleaning static element. This removes any previously displayed checkboxes inside "divRoles" before adding new ones.

    //This iterates over the roles array, where each role object has a .name property.
    roles.forEach((role, index) => {
        //Create and append a div (<div>) for the checkbox:
        let div = document.createElement("div");
        div.className = "form-check form-check-inline col-4";
        divRole.appendChild(div); //child append to the parent

        //Create and append a input (<input>) for the checkbox:
        let inputCheck = document.createElement("input");
        inputCheck.type = "checkbox";
        inputCheck.className = "form-check-input fw-bold";
        //can use element of inputCheck instead this. dueto within forEach loop
        inputCheck.onclick = () => {    // When the checkbox state changes
            if (inputCheck.checked) {    // If the checkbox is checked
                user.roles.push(role);  // Add the role to the user's list of roles  ,  array of roles has been defined under user object
            } else {    // If the checkbox is unchecked
                let extIndex = user.roles.map(userrole => userrole.name).indexOf(role.name); // roles list eken eka object ekak gannawa userrole lesa. eke name eka aragena indexOf eken check karapu kenake ekata samanada kiyala
                if (extIndex != -1) {  // If the role exists in the user's roles list
                    user.roles.splice(extIndex, 1);   // Remove the role from the list
                }
            }
        }

        let extIndex = user.roles.map(userrole => userrole.name).indexOf(role.name); // roles list eken eka object ekak gannawa userrole lesa. eke name eka aragena indexOf eken check karapu kenake ekata samanada kiyala
        if (extIndex != -1) {  // If the role exists in the user's roles list
            inputCheck.checked = true;
        }

        div.appendChild(inputCheck);  //child append to the parent

        //Create and append a label (<label>) for the checkbox:
        let label = document.createElement("label");
        label.className = "form-check-label fw-bold";
        label.innerText = role.name;
        div.appendChild(label);  //child append to the parent


    });

    selectEmployee.disabled = false;
    passwordPassword.disabled = false;
    repasswordPassword.disabled = false;

}

// refresh table area
// create a function dueto refresh table area submit,update,delete 

const refreshUserTable = () => {

    //taking data to user --  function is defined under commonFunction     
    let users = getServiceRequest('/user/alldata');;
    // reciving data from db to frontend



    // data types
    // string  = string / date / number
    // function = object / array / boolean
    let columnList = [
        { columnName: getEmployee, dataType: "function" },  // function name use for columnName. designation is object. so dataType is function
        { columnName: "username", dataType: "string" },
        { columnName: "email", dataType: "string" },
        { columnName: getRole, dataType: "function" },
        { columnName: getStatus, dataType: "function" }


    ]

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
    //employee_id may be have null or has value. so need to check it
    if (dataOb.employee_id != null) {
        return dataOb.employee_id.fullname;
    } else {
        return "-";
    }
}

// define function
// call columnName and pass to it dataOb
const getStatus = (dataOb) => {
    //employee_id may be have null or has value. so need to check it
    //boolean nisa dataOb walin direct ganna puluwan
    if (dataOb.status) {
        return "Active";
    } else {
        return "Not Active";
    }
}

// define function
// call columnName and pass to it dataOb
//role wala thiyenne list ekak nisa direct access karanna baha

//This defines an arrow function named getRole, which takes a single parameter dataOb (expected to be an object containing a roles array).
const getRole = (dataOb) => {
    //A string variable roles is initialized as an empty string (""). This variable will be used to store the concatenated role names.
    let roles = "";
    //dataOb.roles refers to the roles array inside dataOb.
    // is a loop that iterates over each item (object) in the roles array. In each iteration, role represents an individual object inside the roles array.
    //Example of dataOb.roles:
    //roles: [
    //{ name: "Cashier" },
    // { name: "Manager" },

    dataOb.roles.forEach((role, index) => {
        //dataOb.roles is an array containing role objects. .length gives the total number of elements in the array. 
        //Since array indices start from 0, the last index of an array is always length - 1. 
        if (dataOb.roles.length - 1 == index) {
            roles = roles + role.name;    //This line concatenates (adds) the role.name value to the roles string. It also adds a comma and a space (", ") after each role name.
        } else {
            roles = roles + role.name + ", ";    //This line concatenates (adds) the role.name value to the roles string. It also adds a comma and a space (", ") after each role name.
        }

    });
    return roles;  //This returns the final roles string.

}


const userEdit = (dataOb) => {

    // if object,array store to variable. it is store in heap. Ram is kept only refference. if same object add two variables, the object keep seperate reffernce , this refference store in memory space in ram.   

    // same parameters assign two variables, dueto if one is changed as as result both are changed
    // 1) dueto js object convert to string
    // 2) string object convert to js object using json 


    // refference is keept by object and get this object convert to string. this is come to ram. again convert to object.this meet new reffernce in heap.
    //when follow twice above way. define as two objects 
    user = JSON.parse(JSON.stringify(dataOb));
    oldUser = JSON.parse(JSON.stringify(dataOb));

    //set button visibility
    userButtonSubmit.style.visibility = "hidden";
    userButtonEdit.style.visibility = "visible";

    //getServiceRequest("/employee/alldata") is calling a function named getServiceRequest and passing the string "/employee/alldata" as an argument. and these values assign to employees
    let employees = getServiceRequest("/employee/alldata");
    fillDropDown(selectEmployee, "Select Employee", employees, "fullname"); // define function for fill data into dropdown(elementId , dispalymessage , datalistname , displaypropertyname-- employee's property)
    selectEmployee.disabled = true;

    selectEmployee.value = JSON.stringify(user.employee_id);


    if (user.status) {    //if have the auto set value, so changing property of object. db eken property name eka ganne. boolean nisa true

        checkBoxUserStatus.checked = "checked";  //checking the checkbox
        labelUserStatus.innerText = "User Account is Activated";  //changing label
    } else {
        checkBoxUserStatus.checked = "";  //checking the checkbox
        labelUserStatus.innerText = "User Account is Not Activated";  //changing label
    }

    textUserName.value = user.username;
    emailEmail.value = user.email;

    // // note is optional dueto check 
    // if (user.note = null || user.note != undefined) {
    //     textareaNote.value = user.note;
    // } else {
    //     textareaNote.value = "";
    // }

    passwordPassword.disabled = true;
    repasswordPassword.disabled = true;


    //getServiceRequest("role/alldata") is calling a function named getServiceRequest and passing the string "/role/alldata" as an argument. and these values assign to roles
    let roles = getServiceRequest("/role/listwithoutadmin");

    //Select the parent container. Selects the <div> element with the ID "divRoles" from the HTML document.
    let divRole = document.querySelector("#divRoles");
    divRole.innerHTML = ""  //cleaning static element. This removes any previously displayed checkboxes inside "divRoles" before adding new ones.

    //This iterates over the roles array, where each role object has a .name property.
    roles.forEach((role, index) => {
        //Create and append a div (<div>) for the checkbox:
        let div = document.createElement("div");
        div.className = "form-check form-check-inline col-4";
        divRole.appendChild(div); //child append to the parent

        //Create and append a input (<input>) for the checkbox:
        let inputCheck = document.createElement("input");
        inputCheck.type = "checkbox";
        inputCheck.className = "form-check-input fw-bold";
        //can use element of inputCheck instead this. dueto within forEach loop
        inputCheck.onclick = () => {    // When the checkbox state changes
            if (inputCheck.checked) {    // If the checkbox is checked
                user.roles.push(role);  // Add the role to the user's list of roles  ,  array of roles has been defined under user object
            } else {    // If the checkbox is unchecked
                let extIndex = user.roles.map(userrole => userrole.name).indexOf(role.name); // roles list eken eka object ekak gannawa userrole lesa. eke name eka aragena indexOf eken check karapu kenake ekata samanada kiyala
                if (extIndex != -1) {  // If the role exists in the user's roles list
                    user.roles.splice(extIndex, 1);   // Remove the role from the list
                }
            }
        }

        //roles are generated by checkbox while check each roles have include user's role
        //(roles checkbox eken generate wena gaman generate wena hama role ekakma userge role walata ayithida balanna onii)
        let extIndex = user.roles.map(userrole => userrole.name).indexOf(role.name); // roles list eken eka object ekak gannawa userrole lesa. eke name eka aragena indexOf eken check karapu kenake ekata samanada kiyala
        if (extIndex != -1) {  // If the role exists in the user's roles list
            inputCheck.checked = true;
        }

        div.appendChild(inputCheck);  //child append to the parent

        //Create and append a label (<label>) for the checkbox:
        let label = document.createElement("label");
        label.className = "form-check-label fw-bold";
        label.innerText = role.name;
        div.appendChild(label);  //child append to the parent


    });

}





// define function for delete user record
//  dataOb = represent this all value of relevent row
// index = identify which row is deleted
const userDelete = (dataOb, index) => {       //pass dataOb and index from deleteFunction()
    console.log("Delete", dataOb, index);

    // errors not exisist
    // need to user confirmation
    let userConfirm = window.confirm("Are You Sure to delete Following User..?" +
        // add details of user
        "\n Emplyee Name  : " + dataOb.employee_id.name +  //get displayed property
        "\n User User Name : " + dataOb.username +    //direct pass dataOb
        "\n User Email : " + dataOb.email

    );

    // whether check user confirm or not 
    if (userConfirm) {        //pass boolean
        // if user confirm == call post service for pass data object to backend
        //getHTTPServiceRequest() is defined in commonFunction
        let deleteResponse = getHTTPServiceRequest("/user/delete", "DELETE", dataOb); //url,method,data object   -- dataOb awe udin pass karala thiyenne dataOb nisa 
        // if data object passed to backend
        if (deleteResponse == "OK") {

            window.alert("Delete Successfully");
            // object save database
            //  only refresh table
            refreshUserTable();
            //  only refresh form
            refreshUserForm();
            //  when submit button click in form after close collapse
            $("#userFormCollapse").collapse("hide");

        } else {
            // if data object not pass to backend it hasn't problem
            window.alert("Failed to Submit \n" + deleteResponse);
        }

    }


}


// define function for view/print user record
//  dataOb = represent this all value of relevent row
// index = identify which row is viewed
const userView = (dataOb, index) => {
    console.log("View", dataOb, index);


    // option 2

    tdUserName.innerText = dataOb.username;
    tdUserEmail.innerText = dataOb.email;
    tdUserStatus.innerText = dataOb.status;

    // open model
    $("#userModalView").modal("show");

}

// define print function in modal
const buttonPrintRow = () => {

    // open a new tab from exisisting place
    let newWindow = window.open();
    //  change name in browser using js 
    let printView = "<head><title>User Management</title><link rel='stylesheet' href='bootstrap-5.2.3-dist/css/bootstrap.min.css'></head>" + "<body>" + userTableView.outerHTML + "</body>";
    newWindow.document.write(printView);

    // display print table 1500ms of time
    setInterval(() => {          //arrow function
        //   after 1500ms
        //   stop
        newWindow.stop();
        // print
        newWindow.print();
        // close  == when click cancel button auto redirect item table
        newWindow.close();

    }, 1500)


}


const passwordValidator = () => {
    if (passwordPassword.value === repasswordPassword.value) {    //if equale Password and Re - Password
        user.password = passwordPassword.value;
        repasswordPassword.style.border = "3px dashed green";
    } else {
        // invalid password - (not equale password and re password)
        user.password = null;
        repasswordPassword.style.border = "3px dashed red";

    }
}


// function define
const checkFormError = () => {
    // need to check all required properties
    let errors = "";
    // employee name is object dueto set direct property 
    if (user.employee_id == null) {
        errors = errors + "Please Select Employee Name ...! \n";
    }
    if (user.username == null) {
        errors = errors + "Please Enter User Name ...! \n";
    }
    if (user.password == null) {
        errors = errors + "Please Enter Password ...! \n";
    }
    if (oldUser == null) {
        if (repasswordPassword.value == "") {
            errors = errors + "Please Enter Re Password ...! \n";
        }
    }
    if (user.roles.length == 0) { //roles is a list
        errors = errors + "Please Select User Roles ...! \n";
    }
    if (user.email == null) {
        errors = errors + "Please Select Email ...! \n";
    }


    return errors;
}




// user form submit event function
const buttonUserSubmit = () => {
    console.log(user); //user is object in frontend

    // check form error for required element
    //  return error here
    let errors = checkFormError();
    if (errors == "") {
        // errors not exisist
        // need to user confirmation
        let userConfirm = window.confirm("Are You Sure to add Following User..?" +
            // add details of user
            "\n User Employee Name : " + user.employee_id.name +   
            "\n User User Name : " + user.username +
            "\n User Email : " + user.email

        );

        // whether check user confirm or not 
        if (userConfirm) {        //pass boolean
            // if user confirm == call post service for pass data object to backend
            //getHTTPServiceRequest() is defined in commonFunction
            let postResponse = getHTTPServiceRequest("/user/insert", "POST", user); //url,method,data object
            // if data object passed to backend
            if (postResponse == "OK") {
                window.alert("Save Successfully");
                // object save database
                //  only refresh table
                refreshUserTable();
                //  only refresh form
                refreshUserForm();
                //  when submit button click in form after close collapse
                $("#userFormCollapse").collapse("hide");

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

    // check present user and oldUser
    if (user != null && oldUser != null) {
        // there are two elements have to check updates (comparisson of old and new)
        if (user.username != oldUser.username) {
            updates = updates + "User Name is changed..! " + oldUser.username + " into " + user.username + "\n";
        }
        if (user.email != oldUser.email) {
            updates = updates + "Email is changed..! " + oldUser.email + " into " + user.email + "\n";
        }
        // if (user.note != oldUser.note) {
        //     updates = updates + "Note is changed..! " + oldUser.note + " into " + user.note + "\n";
        // }
        if (user.status != oldUser.status) {
            updates = updates + "Status is changed..! " + oldUser.status + " into " + user.status + "\n";
        }
        if (user.roles.length != oldUser.roles.length) {
            updates = updates + "Role is changed..! " + oldUser.status + " into " + user.status + "\n";
        } else {

        }

    }


    return updates;
}

// user form update event function
const buttonUserEdit = () => {
    console.log(user);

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
                let putResponse = getHTTPServiceRequest("/user/update", "PUT", user); //url,method,data object;
                // if data object passed to backend
                if (putResponse == "OK") {
                    window.alert("Update Successfully......!")
                    refreshUserForm();
                    //  when submit button click in form after close collapse
                    $("#userFormCollapse").collapse("hide");

                    refreshUserTable();
                }
            } else {
                window.alert("Failed to Update......!" + putResponse);
            }
        }
    } else {
        window.alert("Form has following error \n" + errors);
    }
}


// we create Object. it is user so assign dataOb to user  (end of userEdit)
