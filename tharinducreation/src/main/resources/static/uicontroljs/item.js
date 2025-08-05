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
    setDefualt([textItemType, selectCategory, textSize ,selectUnitType,selectMeasuringType, textFullName, textRop, textRoq,textPurchasePrice, textProfitRate,textSalePrice ,selectStatus]);

    selectStatus.style.border = "3px dashed green";

    //set button visibility
    itemButtonSubmit.style.visibility = "visible";
    itemButtonEdit.style.visibility = "hidden";


    //taking data to itemStatuses --  function is defined under commonFunction    
    const itemStatuses = getServiceRequest('itemstatus/alldata');
    // reciving data from db to frontend

    //taking data to itemCatogery --  function is defined under commonFunction    
    const itemCatogery = getServiceRequest('itemcategory/alldata');
    // reciving data from db to frontend

    //taking data to itemMeasuringType --  function is defined under commonFunction    
    const itemMeasuringType = getServiceRequest('itemmeasuringtype/alldata');
    // reciving data from db to frontend

    //taking data to itemUnitType --  function is defined under commonFunction    
    const itemUnitType = getServiceRequest('itemunittype/alldata');
    // reciving data from db to frontend


    fillDropDown(selectStatus, "Select Item Status", itemStatuses, "name");
    selectStatus.value = JSON.stringify(itemStatuses[0]); //selected value eka ganne string walin. emanisa JSON.stringify kare
    //value is binded to object
    item.itemstatus_id = JSON.parse(selectStatus.value);
    fillDropDown(selectCategory, "Select Item Category", itemCatogery, "name");
    fillDropDown(selectMeasuringType, "Select Item Status", itemMeasuringType, "name");
    fillDropDown(selectUnitType, "Select Item Status", itemUnitType, "name");



}

const refreshStatusForm = () => {
    //reset item form - static element only
    formStatus.reset();
    
    //create new object
    addnewstatus = new Object();

}

let selectUnitTypeElement = document.querySelector("#selectUnitType");
selectUnitTypeElement.addEventListener("change", () => {
    let itemntype = textItemType.value;
    let category = JSON.parse(selectCategory.value);
    let MeasuringType = JSON.parse(selectMeasuringType.value);
    let Size = textSize.value;
    let UnitType = JSON.parse(selectUnitType.value);

    selectUnitTypeElement.style.border = "3px dashed green";
    item.itemunittype_id = JSON.parse(selectUnitTypeElement.value);

    textFullName.value = itemntype + " " + category.name + " " + MeasuringType.name + " " + Size  + " " + UnitType.name;

    item.itemfullname = textFullName.value;  //binding value
    textFullName.style.border = "3px dashed green";
});

// //define function for generateSalePrive
// const generateSalePrice = () => {
//     let profitRate = textProfitRate.value; //get value of the profit rate
//     let purchasePrice = textPurchasePrice.value; //get value of the purchase price
//     let salePrice = parseFloat(purchasePrice) + (parseFloat(purchasePrice)* parseFloat(profitRate)/100);

//     textSalePrice.value = parseFloat(salePrice).toFixed(2); // convert a value to a floating-point number and then format it to 2 decimal places.
//     item.saleprice = textSalePrice.value;  //binding value
//     textSalePrice.style.border = "3px dotted green";
// }

//define function for generateSalePrice
const generateSalePrice = () => {
    if (textProfitRate.value > 0) {
        let profitrate = textProfitRate.value; //get value of the profitrate
        let purchaseprice = textPurchasePrice.value; //get value of the purchaseprice  
        let saleprice = (parseFloat(purchaseprice) + parseFloat(profitrate));

        textSalePrice.value = parseFloat(saleprice).toFixed(2); // convert a value to a floating-point number and then format it to 2 decimal places.
        item.saleprice = textSalePrice.value;  //binding value
        textSalePrice.style.border = "3px dashed green";
    } else {
        item.profitrate = null;
        item.saleprice = null;

        textProfitRate.style.border = "3px dashed red";
        textSalePrice.style.border = "1px solid #ced4da";
        textSalePrice.value = "";
    }

}


// refresh table area
// create a function dueto refresh table area submit,update,delete 

const refreshItemTable = () => {

    //taking data to item --  function is defined under commonFunction     
    let items = getServiceRequest('/item/alldata');
    // reciving data from db to frontend


    // data types
    // string  = string / date / number
    // function = object / array / boolean
    //decimal = price
    let columnList = [
        { columnName: "itemno", dataType: "string" },
        { columnName: "itemfullname", dataType: "string" },
        { columnName: "purchaseprice", dataType: "decimal" },
        { columnName: "saleprice", dataType: "decimal" },
        { columnName: "rop", dataType: "string" },
        { columnName: getItemStatus, dataType: "function" },   // function name use for columnName. itemStatus is object. so dataType is function  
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

    //if value is equale to Available  
    if (dataOb.itemstatus_id.name == "Available") {
        //if value is equale to Available it should background color is green and p-2   
        return "<p class ='p-2 bg-success fw-bold text-center'>" + dataOb.itemstatus_id.name;
    }

    //if value is equale to Not Available
    if (dataOb.itemstatus_id.name == "Not Available") {
        //if value is equale to Available it should background color is yellow and p-2   
        return "<p class ='p-2 bg-warning fw-bold text-center'>" + dataOb.itemstatus_id.name;
    }

    //if value is equale to Deleted   
    if (dataOb.itemstatus_id.name == "Deleted") {
        //if value is equale to Not Active it should background color is red and p-2   
        return "<p class ='p-2 bg-danger fw-bold text-center'>" + dataOb.itemstatus_id.name;
    }
}

// define function for view/print new status record
// dataOb = represent this all value of relevent row
// index = identify which row is viewed
const addNewStatus = (dataOb, index) => {
    console.log("View", dataOb, index);

    // open model
    $("#itemStatusModalView").modal("show");

}

// define buttonSubmitNewStatus function in modal
const buttonSubmitNewStatus = () => {

    // open a new tab from exisisting place
    let newWindow = window.open();
    //  change name in browser using js 
    let printView = "<head><title>Add New Status</title><link rel='stylesheet' href='bootstrap-5.2.3-dist/css/bootstrap.min.css'></head>" + "<body>" + itemAddNewStatus.outerHTML + "</body>";
    newWindow.document.write(printView);

}



// item form submit event function
const buttonSubmitNewStatus1 = () => {
    console.log(item); //item is object in frontend

    // check form error for required element
    //  return error here
    let errors = checkFormError();
    if (errors == "") {
        // errors not exisist
        // need to user confirmation
        let userConfirm = window.confirm("Are You Sure to add Following Status..?" +
            // add details of item
            "\n Item Status : " + itemstatus.name   //get displayed property
           
        );

        // whether check user confirm or not 
        if (userConfirm) {        //pass boolean
            // if user confirm == call post service for pass data object to backend
            //getHTTPServiceRequest() is defined in commonFunction
            let postResponse = getHTTPServiceRequest("/addnewstatus/insert", "POST", itemstatus); //url,method,data object
            // if data object passed to backend
            if (postResponse == "OK") {
                window.alert("Save Successfully");
                // object save database
                //  only refresh table
                refreshItemTable();
                //  only refresh form
                refreshItemForm();
                //  when submit button click in form after close collapse
                $("#itemStatusModalView").modal("hide");

            } else {
                // if data object not pass to backend it hasn't problem
                window.alert("Failed to Submit \n" + postResponse);
            }

        }
    }

     else {
        window.alert("Form has following error \n" + errors);

    }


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
    console.log("Edit", dataOb, index);
    //select karapu coloumns tika table ekata genawa. table eke edit button eka click karama ema record ekata adala siyaluma data form ekata fill wenna oni. emanisa queryak liyanawa.
    item = getServiceRequest("/item/getbyid?id=" + dataOb.id); //getbyid hadanna oni ItemController.java wala @GetMapping lesa
    oldItem = getServiceRequest("/item/getbyid?id=" + dataOb.id);

    //set button visibility
    itemButtonSubmit.style.visibility = "hidden";
    itemButtonEdit.style.visibility = "visible";

    // refference is keept by object and get this object convert to string. this is come to ram. again convert to object.this meet new reffernce in heap.
    //when follow twice above way. define as two objects 


    //direct set for text element
    textItemType.value = item.itemtype;
    //direct set for text element
     textSize.value = item.size;
    //direct set for text element
    textFullName.value = item.itemfullname
    //direct set for text element
    textRop.value = item.rop;
    //direct set for text element
    textRoq.value = item.roq;
    //direct set for text element
    textPurchasePrice.value = item.purchaseprice;
    //direct set for text element
    textProfitRate.value = item.profitrate;
    //direct set for text element
    textSalePrice.value = item.saleprice;

    // this is dynamic. so values have as object dueto 
    selectStatus.value = JSON.stringify(item.itemstatus_id);
    // this is dynamic. so values have as object dueto 
    selectCategory.value = JSON.stringify(item.itemcategory_id);
    // this is dynamic. so values have as object dueto 
    selectMeasuringType.value = JSON.stringify(item.itemmeasuringtype_id);
    // this is dynamic. so values have as object dueto 
    selectUnitType.value = JSON.stringify(item.itemunittype_id);


    // // these are optional dueto check 
    // if (dataOb.note == null) {
    //     textareaNote.value = "";
    // } else {
    //     textareaNote.value = dataOb.note;
    // }


    // if object,array store to variable. it is store in heap. Ram is kept only refference. if same object add two variables, the object keep seperate reffernce , this refference store in memory space in ram.   

    // same parameters assign two variables, dueto if one is changed as as result both are changed
    // 1) dueto js object convert to string
    // 2) string object convert to js object using json 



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

        "\n Item Name : " + dataOb.name    //direct pass dataOb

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

    tdItemNo.innerText = dataOb.itemno;
    tdItemType.innerText = dataOb.itemtype;
    tdItemPurchasePrice.innerText = dataOb.purchaseprice;
    tdItemSalePrice.innerText = dataOb.saleprice;

    // tdItemsize.innerText = dataOb.size;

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

    if (item.itemtype == null) {
        errors = errors + "Please Enter Item Type ...! \n";
    }
    // itemcategory is object dueto set direct property 
    if (item.itemcategory_id == null) {
        errors = errors + "Please Select Category ...! \n";
    }
    // itemmeasuringtype_id is object dueto set direct property 
    if (item.itemmeasuringtype_id == null) {
        errors = errors + "Please Select Messuring Type ...! \n";
    }
    if (item.size == null) {
        errors = errors + "Please Select Size ...! \n";
    }
    // Unit Type is object dueto set direct property 
    if (item.itemunittype_id == null) {
        errors = errors + "Please Select Unit Type ...! \n";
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
    if (item.purchaseprice == null) {
        errors = errors + "Please Enter Purchase Price ...! \n";
    }
    if (item.profitrate == null) {
        errors = errors + "Please Enter Profit Rate ...! \n";
    }
    if (item.saleprice == null) {
        errors = errors + "Please Enter Sale Price ...! \n";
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

            "\n Item Type : " + item.itemtype +
            "\n Item Category : " + item.itemcategory_id.name +  //get displayed property
            "\n Item Size : " + item.size +
            "\n Item Unit Type : " + item.itemunittype_id.name +  //get displayed property
            "\n Item Measuring Type : " + item.itemmeasuringtype_id.name +  //get displayed property
            "\n Item Rop : " + item.rop +
            "\n Item Roq : " + item.roq +
            "\n Item Profite Rate : " + item.profitrate +
            "\n Item Status : " + item.itemstatus_id.name  //get displayed property
            // "\n Item Note : " + item.note

        );

        // whether check user confirm or not 
        if (userConfirm) {        //pass boolean
            // if user confirm == call post service for pass data object to backend
            //getHTTPServiceRequest() is defined in commonFunction
            let postResponse = getHTTPServiceRequest("/item/insert", "POST", item); //url,method,data object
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
        if (item.itemtype != oldItem.itemtype) {
            updates = updates + "Item Type is changed..! " + oldItem.itemtype + " into " + item.itemtype + "\n";
        }
        if (item.itemcategory_id.name != oldItem.itemcategory_id.name) {
            updates = updates + "Catogery is changed..! " + oldItem.itemcategory_id.name + " into " + item.itemcategory_id.name + "\n";
        }
        if (item.size != oldItem.size) {
            updates = updates + "Size is changed..! " + oldItem.size + " into " + item.size + "\n";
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
        // if (item.note != oldItem.note) {
        //     updates = updates + "Note is changed..! " + oldItem.note + " into " + item.note + "\n";
        // }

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
                let putResponse = getHTTPServiceRequest("/item/update", "PUT", item); //url,method,data object;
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







