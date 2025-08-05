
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

    refreshPricerequestTable();
    refreshPricerequestForm();



});


// refresh form
const refreshPricerequestForm = () => {

    //1 create global object
    // reason ==  2 define properties in created object (in validation)
    //  3 if value is valid and create property and value set to property within object (in validation)

    pricerequest = new Object();
    // should clean text element
    formpricerequest.reset(); 

    // remove js validation colour
    setDefualt([selectItem, dateDate, selectStatus, textQuentity]);

    selectStatus.style.border = "3px dashed green";

    //set button visibility
    pricerequestButtonSubmit.style.visibility = "visible";
    pricerequestButtonEdit.style.visibility = "hidden";


     //set min max value [YYYY-MM-DD]
    //Date object eka thiyena format eka wenas. ema Date object eka YYYY-MM-DD me format ekata gannawa.
    let currentDate = new Date(); //Date constructor eka assign karanawa currentDate ekata
    //currentDate object eken month eka call karala illa gannawa
    let currentMonth = currentDate.getMonth() + 1; // [0-11] lesa thiyenne.but,0 lesa month ekak nathi nisa 1 k ekathu karanawa.
    if (currentMonth < 10) {  //currentMonth eka 10 ta wada kudainama
        currentMonth = '0' + currentMonth;
    }
    //currentDate object eken Date eka call karala illa gannawa
    let currentDay = currentDate.getDate(); // [1-31] - 1 to 9 dakawa thiyenne eka character ekai. ape format ekata eya ajust karagatha yuthui. 
    if (currentDay < 10) {  //currentDay eka 10 ta wada kudainama
        currentDay = '0' + currentDay;
    }
    dateDate.min = currentDate.getFullYear() + "-" + currentMonth + "-" + currentDay; //min value eka wanne current date eka
    //currentDate object eken month eka call karala illa gannawa

    currentDate.setDate(currentDate.getDate() + 14);
    let maxCurrentMonth = currentDate.getMonth() + 1; // [0-11] lesa thiyenne.but,0 lesa month ekak nathi nisa 1 k ekathu karanawa.
    if (maxCurrentMonth < 10) {  //maxCurrentMonth eka 10 ta wada kudainama
        maxCurrentMonth = '0' + maxCurrentMonth;
    }
    //currentDate object eken Date eka call karala illa gannawa
    let maxCurrentDay = currentDate.getDate(); // [1-31] - 1 to 9 dakawa thiyenne eka character ekai. ape format ekata eya ajust karagatha yuthui. 
    if (maxCurrentDay < 10) {  //maxCurrentDay eka 10 ta wada kudainama
        maxCurrentDay = '0' + maxCurrentDay;
    }

    dateDate.max = currentDate.getFullYear() + "-" + maxCurrentMonth + "-" + maxCurrentDay; //current date eke idan dawas 14 k issaraha dawasak  
    

    //taking data to pricerequest --  function is defined under commonFunction     
    let items = getServiceRequest('/item/alldata');
    // reciving data from db to frontend - common function

    allSuppliers = getServiceRequest('supplier/alldata');
    //fill data to all suppliers
    fillDropDown(selectAllSupplier, "", allSuppliers, "name");


    //taking data to pricerequestStatuses --  function is defined under commonFunction    
    const pricerequestStatuses = getServiceRequest('pricerequeststatus/alldata');
    // reciving data from db to frontend
    

    fillDropDown(selectItem, "Select Item", items, "itemfullname");

    fillDropDown(selectStatus, "Select Price Request Status", pricerequestStatuses, "name");
    selectStatus.value = JSON.stringify(pricerequestStatuses[0]); //selected value eka ganne string walin. emanisa JSON.stringify kare
    //value is binded to object
    pricerequest.pricerequeststatus_id = JSON.parse(selectStatus.value);

}

//define function for filter supplier by selected item ---- item eka supply karana suppliersla supplier drop down ekata enna oni
const filterSupplierByItem = () => {
    //taking data to supplier --  function is defined under commonFunction    
    const suppliers = getServiceRequest("/supplier/listwithitem/" + JSON.parse(selectItem.value).id);
    // reciving data from db to frontend
    //json pass kare item drop down eakak nisa. dropdown eke selected value eka illagannwa eyin ena object eke primary key eka illagannawa.
    fillDropDownTwo(selectAllSupplier, "Select Supplier", suppliers, "supplierno", "name");

}

// refresh table area
// create a function dueto refresh table area submit,update,delete 

const refreshPricerequestTable = () => {

    //taking data to pricerequest --  function is defined under commonFunction     
    let pricerequests = getServiceRequest('/pricerequest/alldata');
    // reciving data from db to frontend


    // data types
    // string  = string / date / number
    // function = object / array / boolean
    let columnList = [
        { columnName: getItem, dataType: "function" }, // function name use for columnName. designation is object. so dataType is function
        { columnName: "requiredate", dataType: "string" },
        { columnName: "quentity", dataType: "string" },
        { columnName: getPricerequestStatus, dataType: "function" }
    ];


    // call fillDataIntoTable function(tableBodyId ,dataList ,editFunction, deleteFunction, viewFunction)
    //  ok this both fillDataIntoTableOne & fillDataIntoTableTwo
    fillDataIntoTableThree(tablePricerequestBody, pricerequests, columnList, pricerequestEdit, pricerequestDelete, pricerequestView); //these last three should define
    // buttonvisibility default value is true. if not need to visible I can add false before end of paranthase


    // fillDataIntoTableThree(tablePricerequestBody, pricerequests, columnList,true);

    // this option use after fill data into table
    //identify table in jQuery and call function of DataTable 
    $('#tablePricerequest').DataTable();

}

// define function
// call columnName and pass to it dataOb
const getItem = (dataOb) => {
    return dataOb.item_id.itemfullname;
}


const getPricerequestStatus = (dataOb) => {

    //if value is equale to Requested
    if (dataOb.pricerequeststatus_id.name == "Requested") {
        //if value is equale to Requested it should background color is green and p-2   
        return "<p class ='p-2 bg-success fw-bold text-center'>" + dataOb.pricerequeststatus_id.name;
    }

    //if value is equale to Cancelled
    if (dataOb.pricerequeststatus_id.name == "Cancelled") {
        //if value is equale to Cancelled it should background color is yellow and p-2   
        return "<p class ='p-2 bg-warning fw-bold text-center'>" + dataOb.pricerequeststatus_id.name;
    }
    
    //if value is equale to Received
    if (dataOb.pricerequeststatus_id.name == "Received") {
        //if value is equale to Received it should background color is info and p-2   
        return "<p class ='p-2 bg-info fw-bold text-center'>" + dataOb.pricerequeststatus_id.name;
    }
    //if value is equale to Removed
    if (dataOb.pricerequeststatus_id.name == "Removed") {
        //if value is equale to Removed it should background color is red and p-2   
        return "<p class ='p-2 bg-danger fw-bold text-center'>" + dataOb.pricerequeststatus_id.name;
    }
}


// define function for edit pricerequest record
//  dataOb = represent this all value of relevent row
// index = identify which row is edited


//edit = form
// function define for pricerequest refill
const pricerequestEdit = (dataOb, index) => {
    console.log("Edit" , dataOb, index);
    //select karapu coloumns tika table ekata genawa. table eke edit button eka click karama ema record ekata adala siyaluma data form ekata fill wenna oni. emanisa queryak liyanawa.
    pricerequest = getServiceRequest("/pricerequest/getbyid?id=" + dataOb.id); //getbyid hadanna oni SupplierController.java wala @GetMapping lesa
    oldPricerequest = getServiceRequest("/pricerequest/getbyid?id=" + dataOb.id);


    //set button visibility
    pricerequestButtonSubmit.style.visibility = "hidden";
    pricerequestButtonEdit.style.visibility = "visible";


    selectItem.value = JSON.stringify(pricerequest.item_id);
    //direct set for text element
    dateDate.value = pricerequest.requiredate;
    //this is dynamic. so values have as object dueto 
    selectStatus.value = JSON.stringify(pricerequest.pricerequeststatus_id);
    textQuentity.value = pricerequest.quentity;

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
   // pricerequest = JSON.parse(JSON.stringify(dataOb));
   // oldPricerequest = JSON.parse(JSON.stringify(dataOb));



    //  when edit button click in table after open collapse
    //  define element
    $("#pricerequestFormCollapse").collapse("show");

}



// define function for delete pricerequest record
//  dataOb = represent this all value of relevent row
// index = identify which row is deleted
const pricerequestDelete = (dataOb, index) => {       //pass dataOb and index from deleteFunction()
    console.log("Delete", dataOb, index);

    // errors not exisist
    // need to user confirmation
    let userConfirm = window.confirm("Are You Sure to delete Following Price Request..?" +
        // add details of pricerequest
        "\n Price Request Item : " + dataOb.item_id.itemfullname +     //get displayed property
        "\n Price Request Required Date : " + dataOb.requiredate +
        "\n Price Request Status : " + dataOb.pricerequeststatus_id.name +
        "\n Price Request Quentity : " + dataOb.quentity      //direct pass dataOb
       // "\n Price Request Note : " + dataOb.note

    );

    // whether check user confirm or not 
    if (userConfirm) {        //pass boolean
        // if user confirm == call post service for pass data object to backend
        //getHTTPServiceRequest() is defined in commonFunction
        let deleteResponse = getHTTPServiceRequest("/pricerequest/delete", "DELETE", dataOb); //url,method,data object   -- dataOb awe udin pass karala thiyenne dataOb nisa 
        // if data object passed to backend
        if (deleteResponse == "OK") {

            window.alert("Delete Successfully");
            // object save database
            //  only refresh table
            refreshPricerequestTable();
            //  only refresh form
            refreshPricerequestForm();
            //  when submit button click in form after close collapse
            $("#pricerequestFormCollapse").collapse("hide");

        } else {
            // if data object not pass to backend it hasn't problem
            window.alert("Failed to Submit \n" + deleteResponse);
        }

    }

}

// define function for view/print pricerequest record
//  dataOb = represent this all value of relevent row
// index = identify which row is viewed
const pricerequestView = (dataOb, index) => {
    console.log("View", dataOb, index);


    // option 2

    tdpricerequestNo.innerText = dataOb.pricerequestno;
    tdpricerequestDate.innerText = dataOb.requiredate;
    tdpricerequestStatus.innerText = dataOb.pricerequeststatus_id.name;
    tdpricerequestQuentity.innerText = dataOb.quentity;


    // open model
    $("#pricerequestModalView").modal("show");


}

// define print function in modal
const buttonPrintRow = () => {

    // open a new tab from exisisting place
    let newWindow = window.open();
    //  change name in browser using js 
    let printView = "<head><title>Price Request Management</title><link rel='stylesheet' href='bootstrap-5.2.3-dist/css/bootstrap.min.css'></head>" + "<body>" + pricerequestTableView.outerHTML + "</body>";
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

    // item is object dueto set direct property 
    if (pricerequest.item_id == null) {
        errors = errors + "Please Select Item ...! \n";
    }
    if (pricerequest.requiredate == null) {      //pricerequest requiredate null nam, exisiting errors thiyenawanam concate karanawa string new line ekak daala errors kiyana variable ekata assigin karanawa.
      
        errors = errors + "Please Select Date ...! \n";
    }
     // status is object dueto set direct property 
     if (pricerequest.pricerequeststatus_id == null) { 
        errors = errors + "Please Select Status ...! \n";
    }
    if (pricerequest.quentity == null) {
        errors = errors + "Please Enter Quentity ...! \n";
    }
   
    

    return errors; //errors thiyenawanam errors return karanawa. errors nathnam sring return karanawa   359  let errors = "";
}

// pricerequest form submit event function
const buttonPricerequestSubmit = () => {
    console.log(pricerequest); //pricerequest is object in frontend

    // check form error for required element
    //  return error here
    let errors = checkFormError();
    if (errors == "") {
        // errors not exisist
        // need to user confirmation
        let userConfirm = window.confirm("Are You Sure to add Following Price Request..?" +
            // add details of pricerequest
            "\n Price Request Item : " + pricerequest.item_id.itemfullname +  //get displayed property
            "\n Price Request Required Date : " + pricerequest.requiredate +
            "\n Price Request Status : " + pricerequest.pricerequeststatus_id.name +
            "\n Price Request Quentity : " + pricerequest.quentity 

          
        );

        // whether check user confirm or not 
        if (userConfirm) {        //pass boolean
            // if user confirm == call post service for pass data object to backend
            //getHTTPServiceRequest() is defined in commonFunction
            let postResponse = getHTTPServiceRequest("/pricerequest/insert", "POST", pricerequest); //url,method,data object
            // if data object passed to backend
            if (postResponse == "OK") {
                window.alert("Save Successfully");
                // object save database
                //  only refresh table
                refreshPricerequestTable();
                //  only refresh form
                refreshPricerequestForm();
                //  when submit button click in form after close collapse
                $("#pricerequestFormCollapse").collapse("hide");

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

    // check present pricerequest and oldPricerequest
    if (pricerequest != null && oldPricerequest != null) {
        // there are two elements have to check updates (comparisson of old and new)
        
        if (pricerequest.item_id.itemfullname != oldPricerequest.item_id.itemfullname) {
            updates = updates + "Item is changed..! " + oldPricerequest.item_id.itemfullname + " into " + pricerequest.item_id.itemfullname + "\n";
        }
        if (pricerequest.requiredate != oldPricerequest.requiredate) {
            updates = updates + "Require Date is changed..! " + oldRequiredate.dob + " into " + requiredate.dob + "\n";
        }
        if (pricerequest.pricerequeststatus_id.name != oldPricerequest.pricerequeststatus_id.name) {
            updates = updates + "Status is changed..! " + oldPricerequest.pricerequeststatus_id.name + " into " + pricerequest.pricerequeststatus_id.name + "\n";
        }
        if (pricerequest.quentity != oldPricerequest.quentity) {
            updates = updates + "Quentity is changed..! " + oldPricerequest.quentity + " into " + pricerequest.quentity + "\n";
        }
        // if (pricerequest.note != oldPricerequest.note) {
        //     updates = updates + "Note is changed..! " + oldPricerequest.note + " into " + pricerequest.note + "\n";
        // }

    }


    return updates;
}

// employee form update event function
const buttonPricerequestEdit = () => {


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
                let putResponse = getHTTPServiceRequest("/pricerequest/update", "PUT", pricerequest); //url,method,data object;
                // if data object passed to backend
                if (putResponse == "OK") {
                    window.alert("Update Successfully......!")
                    refreshPricerequestForm();
                    //  when submit button click in form after close collapse
                    $("#pricerequestFormCollapse").collapse("hide");

                    refreshPricerequestTable();
                }
            } else {
                window.alert("Failed to Update......!" + putResponse);
            }
        }
    } else {
        window.alert("Form has following error \n" + errors);
    }
}


// we create Object. it is pricerequest so assign dataOb to pricerequest (end of pricerequestEdit)
