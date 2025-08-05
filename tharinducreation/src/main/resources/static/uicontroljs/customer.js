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

    refreshCustomerTable();
    refreshCustomerForm();



});

// refresh form
const refreshCustomerForm = () => {

    //1 create global object
    // reason ==  2 define properties in created object (in validation)
    //  3 if value is valid and create property and value set to property within object (in validation)

    customer = new Object();

    // should clean text element
    customerForm.reset();

    // remove js validation colour
    setDefualt([textName, selectStatus, emailEmail, textLandNo, textMobileNo, textareaAddress,textNic]);
    
    selectStatus.style.border = "3px dashed green";

    //set button visibility
       customerButtonSubmit.style.visibility = "visible";
       customerButtonEdit.style.visibility = "hidden";     
      

    //taking data to customerStatuses --  function is defined under commonFunction    
    const customerStatuses = getServiceRequest('customerstatus/alldata');
    // reciving data from db to frontend

    fillDropDown(selectStatus, "Select Customer Status", customerStatuses, "name");
    selectStatus.value = JSON.stringify(customerStatuses[0]); //selected value eka ganne string walin. emanisa JSON.stringify kare
    //value is binded to object
    customer.customerstatus_id = JSON.parse(selectStatus.value);


}

// refresh table area
// create a function dueto refresh table area submit,update,delete 

const refreshCustomerTable = () => {

    //taking data to customer --  function is defined under commonFunction     
    let customers = getServiceRequest('/customer/alldata');;
    // reciving data from db to frontend



    // data types
    // string  = string / date / number
    // function = object / array / boolean
    let columnList = [
        { columnName: "name", dataType: "string" },
        { columnName: "email", dataType: "string" },
        { columnName: "mobileno", dataType: "string" },
        { columnName: "address", dataType: "string" },
        { columnName: getCustomerStatus, dataType: "function" },  // function name use for columnName. customerStatus is object. so dataType is function
        { columnName: "nic", dataType: "string" }, 
    ];


    // call fillDataIntoTable function(tableBodyId ,dataList ,editFunction, deleteFunction, viewFunction)
    //  ok this both fillDataIntoTableOne & fillDataIntoTableTwo
    fillDataIntoTableThree(tableCustomerBody, customers, columnList, customerEdit, customerDelete, customerView); //these last three should define
    // buttonvisibility default value is true. if not need to visible I can add false before end of paranthase


    // fillDataIntoTableThree(tableCustomerBody, customer, columnList,true);

    // this option use after fill data into table
    //identify table in jQuery and call function of DataTable 
    $('#tableCustomer').DataTable();

}

// define function
// call columnName and pass to it dataOb
const getCustomerStatus = (dataOb) => {

    //if value is equale to Active  
    if (dataOb.customerstatus_id.name == "Active") {
        //if value is equale to Active it should background color is green and p-2   
        return "<p class ='p-2 bg-success fw-bold text-center'>" + dataOb.customerstatus_id.name;
    }

    //if value is equale to Not Active  
    if (dataOb.customerstatus_id.name == "Not Active") {
        //if value is equale to Not Active it should background color is red and p-2   
        return "<p class ='p-2 bg-danger fw-bold text-center'>" + dataOb.customerstatus_id.name;
    }
}

// define function for edit customer record
//  dataOb = represent this all value of relevent row
// index = identify which row is edited


//edit = form
// function define for customer refill
const customerEdit = (dataOb, index) => {

     //set button visibility
     customerButtonSubmit.style.visibility = "hidden";
     customerButtonEdit.style.visibility = "visible";

    //direct set for text element
    textName.value = dataOb.name;

    //direct set for text element
    emailEmail.value = dataOb.email; //this is static. so set default
    // this is dynamic. so values have as object dueto 
    selectStatus.value = JSON.stringify(dataOb.customerstatus_id);
    textMobileNo.value = dataOb.mobileno;
    textareaAddress.value = dataOb.address;
    textNic.value =  dataOb.nic;  

    // these are optional dueto check 
    if (dataOb.landno == null) {
        textLandNo.value = "";
    } else {
        textLandNo.value = dataOb.landno;
    }

    // these are optional dueto check 
    // if (dataOb.note == null) {
    //     textareaNote.value = "";
    // } else {
    //     textareaNote.value = dataOb.note;
    // }


    // if object,array store to variable. it is store in heap. Ram is kept only refference. if same object add two variables, the object keep seperate reffernce , this refference store in memory space in ram.   

    // same parameters assign two variables, dueto if one is changed as as result both are changed
    // 1) dueto js object convert to string
    // 2) string object convert to js object using json 


    // refference is keept by object and get this object convert to string. this is come to ram. again convert to object.this meet new reffernce in heap.
    //when follow twice above way. define as two objects 
    customer = JSON.parse(JSON.stringify(dataOb));
    oldCustomer = JSON.parse(JSON.stringify(dataOb));



    //  when edit button click in table after open collapse
    //  define element
    $("#customerFormCollapse").collapse("show");

}


// define function for delete customer record
//  dataOb = represent this all value of relevent row
// index = identify which row is deleted
const customerDelete = (dataOb, index) => {       //pass dataOb and index from deleteFunction()
    console.log("Delete", dataOb, index);

    // errors not exisist
    // need to user confirmation
    let userConfirm = window.confirm("Are You Sure to delete Following Customer..?" +
        // add details of customer

        "\n Customer Name : " + dataOb.name +   //direect pass dataOb
        "\n Customer Email : " + dataOb.email +
        "\n Customer Status : " + dataOb.customerstatus_id.name +  //get displayed property
        "\n Customer Mobile : " + dataOb.mobileno +
        "\n Customer Land : " + dataOb.landno +
        "\n Customer Address : " + dataOb.address 
        // "\n Customer NIC : " + dataOb.nic
        // "\n Customer Note : " + dataOb.note

    );

    // whether check user confirm or not 
    if (userConfirm) {        //pass boolean
        // if user confirm == call post service for pass data object to backend
        //getHTTPServiceRequest() is defined in commonFunction
        let deleteResponse = getHTTPServiceRequest("/customer/delete", "DELETE", dataOb); //url,method,data object   -- dataOb awe udin pass karala thiyenne dataOb nisa 
        // if data object passed to backend
        if (deleteResponse == "OK") {

            window.alert("Delete Successfully");
            // object save database
            //  only refresh table
            refreshCustomerTable();
            //  only refresh form
            refreshCustomerForm();
            //  when submit button click in form after close collapse
            $("#customerFormCollapse").collapse("hide");

        } else {
            // if data object not pass to backend it hasn't problem
            window.alert("Failed to Submit \n" + deleteResponse);
        }

    }


}

// define function for view/print customer record
//  dataOb = represent this all value of relevent row
// index = identify which row is viewed
const customerView = (dataOb, index) => {
    console.log("View", dataOb, index);


    // option 2

    tdCustomerName.innerText = dataOb.name;
    tdCustomerStatus.innerText = dataOb.customerstatus_id.name;
    tdCustomerEmail.innerText = dataOb.email;
    tdCustomerLandNo.innerText = dataOb.landno;
    tdCustomerMobileNo.innerText = dataOb.mobileno;
    tdCustomerAddress.innerText = dataOb.address;
    // tdCustomerNote.innerText = dataOb.note;
    tdCustomerAddedDateTime.innerText = dataOb.added_datetime;
    tdCustomerAddedUser.innerText = dataOb.added_user;


    // open model
    $("#customerModalView").modal("show");


}

// define print function in modal
const buttonPrintRow = () => {

    // open a new tab from exisisting place
    let newWindow = window.open();
    //  change name in browser using js 
    let printView = "<head><title>Customer Management</title><link rel='stylesheet' href='bootstrap-5.2.3-dist/css/bootstrap.min.css'></head>" + "<body>" + customerTableView.outerHTML + "</body>";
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

// function define
const checkFormError = () => {
    // need to check all required properties
    let errors = "";

    if (customer.name == null) {
        errors = errors + "Please Enter Name ...! \n";
    }
    // status is object dueto set direct property 
    if (customer.customerstatus_id == null) {
        errors = errors + "Please Select Status ...! \n";
    }
    if (customer.email == null) {
        errors = errors + "Please Select Email ...! \n";
    }
    if (customer.mobileno == null) {
        errors = errors + "Please Enter Mobile No ...! \n";
    }
    if (customer.address == null) {
        errors = errors + "Please Enter Address ...! \n";
    }
     if (customer.nic == null) {
         errors = errors + "Please Enter NIC ...! \n";
     }



    return errors;
}

// customer form submit event function
const buttonCustomerSubmit = () => {
    console.log(customer); //customer is object in frontend

    // check form error for required element
    //  return error here
    let errors = checkFormError();
    if (errors == "") {
        // errors not exisist
        // need to user confirmation
        let userConfirm = window.confirm("Are You Sure to add Following Customer..?" +
            // add details of customer
           
        "\n Customer Name : " + customer.name +   
        "\n Customer Email : " + customer.email +
        "\n Customer Status : " + customer.customerstatus_id.name +  //get displayed property
        "\n Customer Mobile : " + customer.mobileno +
        "\n Customer Land : " + customer.landno +
        "\n Customer Address : " + customer.address +
         "\n Customer NIC : " + customer.nic
        // "\n Customer Note : " + customer.note
        
        );

        // whether check user confirm or not 
        if (userConfirm) {        //pass boolean
            // if user confirm == call post service for pass data object to backend
                  //getHTTPServiceRequest() is defined in commonFunction
            let postResponse = getHTTPServiceRequest("/customer/insert" , "POST" , customer); //url,method,data object
            // if data object passed to backend
            if (postResponse == "OK") {
                window.alert("Save Successfully");
                // object save database
                //  only refresh table
                refreshCustomerTable();
                //  only refresh form
                refreshCustomerForm();
                //  when submit button click in form after close collapse
                $("#customerFormCollapse").collapse("hide");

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

    // check present customer and oldCustomer
    if (customer != null && oldCustomer != null) {
        // there are two elements have to check updates (comparisson of old and new)
        if (customer.name != oldCustomer.name) {
            updates = updates + "Name is changed..! " + oldCustomer.name + " into " + customer.name + "\n";
        }
        if (customer.customerstatus_id.name != oldCustomer.customerstatus_id.name) {
            updates = updates + "Status is changed..! " + oldCustomer.customerstatus_id.name + " into " + customer.customerstatus_id.name + "\n";
        }
        if (customer.email != oldCustomer.email) {
            updates = updates + "Email is changed..! " + oldCustomer.email + " into " + customer.email + "\n";
        }
        if (customer.landno != oldCustomer.landno) {
            updates = updates + "Land is changed..! " + oldCustomer.landno + " into " + customer.landno + "\n";
        }
        if (customer.mobileno != oldCustomer.mobileno) {
            updates = updates + "Mobile is changed..! " + oldCustomer.mobileno + " into " + customer.mobileno + "\n";
        }
        if (customer.address != oldCustomer.address) {
            updates = updates + "Address is changed..! " + oldCustomer.address + " into " + customer.address + "\n";
        }
        // if (customer.nic != oldCustomer.nic) {
        //     updates = updates + "NIC is changed..! " + oldCustomer.nic + " into " + customer.nic + "\n";
        // }
        // if (customer.note != oldCustomer.note) {
        //     updates = updates + "Note is changed..! " + oldCustomer.note + " into " + customer.note + "\n";
        // }

    }


    return updates;
  

}

// customer form update event function
const buttonCustomerEdit = () => {

 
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
                let putResponse = getHTTPServiceRequest("/customer/update" , "PUT" , customer); //url,method,data object;
                // if data object passed to backend
                if (putResponse == "OK") {
                    window.alert("Update Successfully......!")
                    refreshCustomerForm();
                    //  when submit button click in form after close collapse
                    $("#customerFormCollapse").collapse("hide");

                    refreshCustomerTable();
                }
            } else {
                window.alert("Failed to Update......!" + putResponse);
            }
        }
    } else {
        window.alert("Form has following error \n" + errors);
    }
}


// we create Object. it is customer so assign dataOb to customer  (end of customerEdit)








