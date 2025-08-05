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

    refreshItemTable();
    refreshItemForm();



});

// refresh form
const refreshItemForm = () => {

    //1 create global object
    // reason ==  2 define properties in created object (in validation)
    //  3 if value is valid and create property and value set to property within object (in validation)

    item = new Object();

    // should clean text element
    itemForm.reset();

    // remove js validation colour
    setDefualt([selectName, selectCategory, selectSize, selectUnitType, selectMeasuringType, textRop, textRoq, textProfitRate, selectStatus, textareaNote]);

    //set button visibility
    //customerButtonSubmit.style.visibility = "visible";
    //customerButtonEdit.style.visibility = "hidden";


    //taking data to itemStatuses --  function is defined under commonFunction    
    const itemStatuses = getServiceRequest('itemstatus/alldata');
    // reciving data from db to frontend

    //taking data to itemCatogery --  function is defined under commonFunction    
    const itemCatogery = getServiceRequest('itemCatogery/alldata');
    // reciving data from db to frontend

    //taking data to itemMeasuringType --  function is defined under commonFunction    
    const itemMeasuringType = getServiceRequest('itemMeasuringType/alldata');
    // reciving data from db to frontend

    //taking data to itemUnitType --  function is defined under commonFunction    
    const itemUnitType = getServiceRequest('itemUnitType/alldata');
    // reciving data from db to frontend


    fillDropDown(selectStatus, "Select Item Status", itemStatuses, "name");
    fillDropDown(selectCategory, "Select Item Category", itemCatogery, "name");
    fillDropDown(selectMeasuringType, "Select Item Status", itemMeasuringType, "name");
    fillDropDown(selectUnitType, "Select Item Status", itemUnitType, "name");


}

// refresh table area
// create a function dueto refresh table area submit,update,delete 

const refreshItemTable = () => {

    //taking data to item --  function is defined under commonFunction     
    let items = getServiceRequest('/item/alldata');;
    // reciving data from db to frontend



    // data types
    // string  = string / date / number
    // function = object / array / boolean
    let columnList = [
        { columnName: "name", dataType: "string" },
        { columnName: "rop", dataType: "Integer" },
        { columnName: "roq", dataType: "Integer" },
        { columnName: "profitrate", dataType: "Integer" },
        { columnName: getItemStatus, dataType: "function" },   // function name use for columnName. itemStatus is object. so dataType is function
        { columnName: getitemCatogery, dataType: "function" },   // function name use for columnName. itemCatogery is object. so dataType is function
        { columnName: getitemMeasuringType, dataType: "function" },   // function name use for columnName. itemMeasuringType is object. so dataType is function
        { columnName: getitemUnitType, dataType: "function" }   // function name use for columnName. itemUnitType is object. so dataType is function
    ];


    // call fillDataIntoTable function(tableBodyId ,dataList ,editFunction, deleteFunction, viewFunction)
    //  ok this both fillDataIntoTableOne & fillDataIntoTableTwo
    fillDataIntoTableThree(tableItemBody, items, columnList, itemEdit, itemDelete, itemView); //these last three should define
    // buttonvisibility default value is true. if not need to visible I can add false before end of paranthase


    // fillDataIntoTableThree(tableItemBody, customer, columnList,true);

    // this option use after fill data into table
    //identify table in jQuery and call function of DataTable 
    $('#tableItem').DataTable();

}

// define function
// call columnName and pass to it dataOb
const getItemStatus = (dataOb) => {

    //if value is equale to Active  
    if (dataOb.itemstatus_id.name == "Available") {
        //if value is equale to Active it should background color is green and p-2   
        return "<p class ='p-2 bg-success fw-bold text-center'>" + dataOb.itemstatus_id.name;
    }

    //if value is equale to Not Available   
    if (dataOb.itemstatus_id.name == "Not Available") {
        //if value is equale to Not Active it should background color is red and p-2   
        return "<p class ='p-2 bg-danger fw-bold text-center'>" + dataOb.itemstatus_id.name;
    }
}

// define function
// call columnName and pass to it dataOb
const getitemCatogery = (dataOb) => {
    return dataOb.itemcategory_id.name;
}

// define function
// call columnName and pass to it dataOb
const getitemMeasuringType = (dataOb) => {
    return dataOb.itemmeasuringtype_id.name;
}

// define function
// call columnName and pass to it dataOb
const getitemUnitType = (dataOb) => {
    return dataOb.itemunittype_id.name;
}

// define function for edit item record
//  dataOb = represent this all value of relevent row
// index = identify which row is edited


// define function for edit customer record
//  dataOb = represent this all value of relevent row
// index = identify which row is edited


//edit = form
// function define for item refill
const itemEdit = (dataOb, index) => {


    //direct set for text element
    selectName.value = dataOb.name;
    //direct set for text element
    selectSize.value = dataOb.size;
    //direct set for text element
    textRop.value = dataOb.rop;
    //direct set for text element
    textRoq.value = dataOb.roq;
    //direct set for text element
    textProfitRate.value = dataOb.profitrate;

    // this is dynamic. so values have as object dueto 
    selectStatus.value = JSON.stringify(dataOb.itemstatus_id);
    // this is dynamic. so values have as object dueto 
    selectCategory.value = JSON.stringify(dataOb.itemcategory_id);
    // this is dynamic. so values have as object dueto 
    selectMeasuringType.value = JSON.stringify(dataOb.itemmeasuringtype_id);
    // this is dynamic. so values have as object dueto 
    selectUnitType.value = JSON.stringify(dataOb.itemunittype_id);




    // these are optional dueto check 
    if (dataOb.note == null) {
        textareaNote.value = "";
    } else {
        textareaNote.value = dataOb.note;
    }


    // if object,array store to variable. it is store in heap. Ram is kept only refference. if same object add two variables, the object keep seperate reffernce , this refference store in memory space in ram.   

    // same parameters assign two variables, dueto if one is changed as as result both are changed
    // 1) dueto js object convert to string
    // 2) string object convert to js object using json 


    // refference is keept by object and get this object convert to string. this is come to ram. again convert to object.this meet new reffernce in heap.
    //when follow twice above way. define as two objects 
    item = JSON.parse(JSON.stringify(dataOb));
    oldItem = JSON.parse(JSON.stringify(dataOb));



    //  when edit button click in table after open collapse
    //  define element
    $("#itemFormCollapse").collapse("show");

}

// define function for delete item record
//  dataOb = represent this all value of relevent row
// index = identify which row is deleted
const itemDelete = (dataOb, index) => {       //pass dataOb and index from deleteFunction()
    console.log("Delete", dataOb, index);

    // errors not exisist
    // need to user confirmation
    let userConfirm = window.confirm("Are You Sure to delete Following Item..?" +
        // add details of item

        "\n Item Name : " + dataOb.name +   //direct pass dataOb
        "\n Item Category : " + dataOb.itemcategory_id.name +  //get displayed property
        "\n Item Size : " + dataOb.size +  //get displayed property
        "\n Item Unit Type : " + dataOb.itemunittype_id.name +  //get displayed property
        "\n Item Meauring Type : " + dataOb.itemmeasuringtype_id.name +  //get displayed property
        "\n Item Rop : " + dataOb.rop  + //direct pass dataOb
        "\n Item Roq : " + dataOb.roq  + //direct pass dataOb
        "\n Item Note : " + dataOb.note + //direct pass dataOb
        "\n Item Profit Rate : " + dataOb.profitrate  //direct pass dataOb

    );

    // whether check user confirm or not 
    if (userConfirm) {        //pass boolean
        // if user confirm == call post service for pass data object to backend
        //getHTTPServiceRequest() is defined in commonFunction
        let deleteResponse = getHTTPServiceRequest("/item/delete", "DELETE", dataOb); //url,method,data object   -- dataOb awe udin pass karala thiyenne dataOb nisa 
        // if data object passed to backend
        if (deleteResponse == "OK") {

            window.alert("Delete Successfully");
            // object save database
            //  only refresh table
            refreshItemTable();
            //  only refresh form
            refreshItemForm();
            //  when submit button click in form after close collapse
            $("#itemFormCollapse").collapse("hide");

        } else {
            // if data object not pass to backend it hasn't problem
            window.alert("Failed to Submit \n" + deleteResponse);
        }

    }


}

// define function for view/print item record
//  dataOb = represent this all value of relevent row
// index = identify which row is viewed
const itemView = (dataOb, index) => {
    console.log("View", dataOb, index);




    // option 2

    tdItemName.innerText = dataOb.name;
    tdItemStatus.innerText = dataOb.itemstatus_id.name;
    tdItemsize.innerText = dataOb.size;

    // open model
    $("#itemModalView").modal("show");


}

// define print function in modal
const buttonPrintRow = () => {

    // open a new tab from exisisting place
    let newWindow = window.open();
    //  change name in browser using js 
    let printView = "<head><title>Item Management</title><link rel='stylesheet' href='bootstrap-5.2.3-dist/css/bootstrap.min.css'></head>" + "<body>" + itemTableView.outerHTML + "</body>";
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

    if (item.name == null) {
        errors = errors + "Please Select Name ...! \n";
    }
    // itemcategory is object dueto set direct property 
    if (item.itemcategory_id == null) {
        errors = errors + "Please Select Category ...! \n";
    }
    if (item.size == null) {
        errors = errors + "Please Select Size ...! \n";
    }
     // Unit Type is object dueto set direct property 
     if (item.itemunittype_id == null) {
        errors = errors + "Please Select Unit Type ...! \n";
    }
     // itemmeasuringtype_id is object dueto set direct property 
     if (item.itemmeasuringtype_id == null) {
        errors = errors + "Please Select Messuring Type ...! \n";
    }
    if (item.rop == null) {
        errors = errors + "Please Select Rop ...! \n";
    }
    if (item.roq == null) {
        errors = errors + "Please Select Roq ...! \n";
    }
    if (item.profitrate == null) {
        errors = errors + "Please Select Profit Rate ...! \n";
    }
    // status is object dueto set direct property 
    if (item.itemstatus_id == null) {
        errors = errors + "Please Select Status ...! \n";
    }


    return errors;
}

// item form submit event function
const buttonItemSubmit = () => {
    console.log(item); //item is object in frontend

    // check form error for required element
    //  return error here
    let errors = checkFormError();
    if (errors == "") {
        // errors not exisist
        // need to user confirmation
        let userConfirm = window.confirm("Are You Sure to add Following Item..?" +
            // add details of item
           
        "\n Item Name : " + item.name +   
        "\n Customer Category : " + item.itemcategory_id.name +  //get displayed property
        "\n Item Size : " + item.size +  
        "\n Item Unit Type : " + item.itemunittype_id.name +  //get displayed property
        "\n Item Measuring Type : " + item.itemmeasuringtype_id.name +  //get displayed property
        "\n Item Rop : " + item.rop +  
        "\n Item Roq : " + item.roq +
        "\n Item Profite Rate : " + item.profitrate +  
        "\n Item Status : " + item.itemstatus_id.name +  //get displayed property
        "\n Item Note : " + item.note
        
        );

        // whether check user confirm or not 
        if (userConfirm) {        //pass boolean
            // if user confirm == call post service for pass data object to backend
                  //getHTTPServiceRequest() is defined in commonFunction
            let postResponse = getHTTPServiceRequest("/item/insert" , "POST" , item); //url,method,data object
            // if data object passed to backend
            if (postResponse == "OK") {
                window.alert("Save Successfully");
                // object save database
                //  only refresh table
                refreshItemTable();
                //  only refresh form
                refreshItemForm();
                //  when submit button click in form after close collapse
                $("#itemFormCollapse").collapse("hide");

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

    // check present item and oldItem
    if (item != null && oldItem != null) {
        // there are two elements have to check updates (comparisson of old and new)
        if (item.name != oldItem.name) {
            updates = updates + "Name is changed..! " + oldItem.name + " into " +item.name + "\n";
        }
        if (item.itemcategory_id.name != oldItem.itemcategory_id.name) {
            updates = updates + "Catogery is changed..! " + oldItem.itemcategory_id.name + " into " + item.itemcategory_id.name + "\n";
        }
        if (item.size != oldItem.size) {
            updates = updates + "Size is changed..! " + oldItem.size + " into " +item.size + "\n";
        }
        if (item.itemunittype_id.name != oldItem.itemunittype_id.name) {
            updates = updates + "Unit Type is changed..! " + oldItem.itemunittype_id.name + " into " + item.itemunittype_id.name + "\n";
        }
        if (item.itemmeasuringtype_id.name != oldItem.itemmeasuringtype_id.name) {
            updates = updates + "Measurring Type is changed..! " + oldItem.itemmeasuringtype_id.name + " into " + item.itemmeasuringtype_id.name + "\n";
        }
        if (item.rop != oldItem.rop) {
            updates = updates + "Rop is changed..! " + oldItem.rop + " into " + item.rop + "\n";
        }
        if (item.roq != oldItem.roq) {
            updates = updates + "Roq is changed..! " + oldItem.roq + " into " + item.roq + "\n";
        }
        if (item.profitrate != oldItem.profitrate) {
            updates = updates + "Profit Rate is changed..! " + oldItem.profitrate + " into " + item.profitrate + "\n";
        }
        if (item.itemstatus_id.name != oldItem.itemstatus_id.name) {
            updates = updates + "Item Status is changed..! " + oldItem.itemstatus_id.name + " into " + item.itemstatus_id.name + "\n";
        }
        if (customer.note != oldCustomer.note) {
            updates = updates + "Note is changed..! " + oldCustomer.note + " into " + customer.note + "\n";
        }

    }


    return updates;
  

}

// item form update event function
const buttonItemEdit = () => {

 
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
                let putResponse = getHTTPServiceRequest("/item/update" , "PUT" , item); //url,method,data object;
                // if data object passed to backend
                if (putResponse == "OK") {
                    window.alert("Update Successfully......!")
                    refreshItemForm();
                    //  when submit button click in form after close collapse
                    $("#itemFormCollapse").collapse("hide");

                    refreshItemTable();
                }
            } else {
                window.alert("Failed to Update......!" + putResponse);
            }
        }
    } else {
        window.alert("Form has following error \n" + errors);
    }
}


// we create Object. it is item so assign dataOb to item  (end of itemEdit)







