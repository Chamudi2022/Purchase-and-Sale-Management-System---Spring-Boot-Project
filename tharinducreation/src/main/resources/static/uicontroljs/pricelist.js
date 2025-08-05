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

    refreshPriceListTable();
    refreshPriceListForm();

});

// refresh form
const refreshPriceListForm = () => {

    //1 create global object
    // reason ==  2 define properties in created object (in validation)
    //  3 if value is valid and create property and value set to property within object (in validation)

    pricelist = new Object();
    // should clean text element
    formpriceList.reset();

    // remove js validation colour
    setDefualt([dateDate, redateDate, selectSupplier, selectPriceRequest, textItem, selectStatus, textUnitPrice, textQuantity, textLastPrice]);

    selectStatus.style.border = "3px dashed green";

    //set button visibility
    priceListButtonSubmit.style.visibility = "visible";
    priceListButtonEdit.style.visibility = "hidden";


    //taking data to priceListStatuses --  function is defined under commonFunction    
    const priceListStatuses = getServiceRequest('priceliststatus/alldata');
    // reciving data from db to frontend

    fillDropDown(selectStatus, "Select Price List Status", priceListStatuses, "name");
    selectStatus.value = JSON.stringify(priceListStatuses[0]); //o index eka automatically select wiima. //selected value eka ganne string walin. emanisa JSON.stringify kare. value is binded to object reason array list eken value eka gattha nisa
    pricelist.priceliststatus_id = JSON.parse(selectStatus.value);

    //taking data to supplier --  function is defined under commonFunction    
    const Supplier = getServiceRequest('supplier/alldata');
    // reciving data from db to frontend

    //taking data to pricerequest --  function is defined under commonFunction    
    const pricerequests = getServiceRequest('pricerequest/alldata');
    // reciving data from db to frontend

    //taking data to item --  function is defined under commonFunction    
    const items = getServiceRequest('item/alldata');
    // reciving data from db to frontend

    fillDropDown(selectSupplier, "Select Supplier", Supplier, "name");
    fillDropDown(selectPriceRequest, "Select Price Request", pricerequests, "name");
    fillDropDown(textItem, "Enter Item", items, "itemfullname");


    //function for valid date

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
}



// refresh table area
// create a function dueto refresh table area submit,update,delete 

const refreshPriceListTable = () => {

    //taking data to pricelist --  function is defined under commonFunction     
    let pricelists = getServiceRequest('/pricelist/alldata');
    // reciving data from db to frontend


    // data types
    // string  = string / date / number
    // function = object / array / boolean
    // decimal = price

    let columnList = [
        { columnName: getsupplier, dataType: "function" },
        { columnName: "unitprice", dataType: "string" },
        { columnName: "quentity", dataType: "decimal" },
        { columnName: "lastprice", dataType: "decimal" },
        { columnName: getpriceliststatus, dataType: "function" } // function name use for columnName. pricelist status is object. so dataType is function
    ];

    // call fillDataIntoTable function(tableBodyId ,dataList ,editFunction, deleteFunction, viewFunction)
    //  ok this both fillDataIntoTableOne & fillDataIntoTableTwo
    fillDataIntoTableThree(tablePriceListBody, pricelists, columnList, priceListEdit, priceListDelete, priceListView); //these last three should define
    // buttonvisibility default value is true. if not need to visible I can add false before end of paranthase


    // fillDataIntoTableThree(tableSupplierBody, pricelists, columnList,true);

    // this option use after fill data into table
    //identify table in jQuery and call function of DataTable 
    $('#tablePriceList').DataTable();
}

const getsupplier = (dataOb) => {
    return dataOb.supplier_id.name;
}

const getpriceliststatus = (dataOb) => {

    //if value is equale to Valid
    if (dataOb.priceliststatus_id.name == "Valid") {
        //if value is equale to Valid it should background color is green and p-2   
        return "<p class ='p-2 bg-success fw-bold text-center'>" + dataOb.priceliststatus_id.name;
    }
    //if value is equale to InValid 
    if (dataOb.priceliststatus_id.name == "InValid") {
        //if value is equale to InValid it should background color is green and p-2   
        return "<p class ='p-2 bg-success fw-bold text-center'>" + dataOb.priceliststatus_id.name;
    }
    //if value is equale to Cancelled
    if (dataOb.priceliststatus_id.name == "Cancelled") {
        //if value is equale to Cancelled it should background color is red and p-2   
        return "<p class ='p-2 bg-danger fw-bold text-center'>" + dataOb.priceliststatus_id.name;
    }
    //if value is equale to Removed
    if (dataOb.priceliststatus_id.name == "Removed") {
        //if value is equale to Removed it should background color is red and p-2   
        return "<p class ='p-2 bg-danger fw-bold text-center'>" + dataOb.priceliststatus_id.name;
    }
}


// //define function for generateLastPrice
// const generateLastPrice = () => {

//     if (textQuantity.value > 0) {
//         let itemunitprice = pricelist.unitprice;
//        // let quantity = textQuantity.value; //get value of the quantity
//         let quantity = JSON.parse(pricelist.pricerequest_id.quantity);  //price request ekata daapu quantitya enna oni
//         textQuantity.value = quantity;  //set the quentity
//         let lastprice = (parseFloat(itemunitprice) * parseFloat(quantity));

//         textLastPrice.value = parseFloat(lastprice).toFixed(2); // convert a value to a floating-point number and then format it to 2 decimal places.
//         pricelist.lastprice = textLastPrice.value;  //binding value
//         textLastPrice.style.border = "3px dashed green";
//     } else {
//         pricelist.quantity = null;
//         pricelist.lastprice = null;

//         textQuantity.style.border = "3px dashed red";
//         textLastPrice.style.border = "1px solid #ced4da";
//         textLastPrice.value = "";
//     }

// }


//define function for generateLastPrice
const generateLastPrice = () => {
    if (textQuantity.value > 0) {
        let itemunitprice = pricelist.unitprice;
        //item ekata adala price eka auto ganima
        // textUnitPrice.value = item;
        //pricelist.unitPrice = parseFloat(textUnitPrice.value).toFixed(2);
        // textUnitPrice.style.border = "3px dotted green";

        let quantity = textQuantity.value; //get value of the quantity
        // let unitprice = textUnitPrice.value; //get value of the unitprice  
        // let unitprice =  pricelist.unitPrice; //get value of the unitprice 
        let lastprice = (parseFloat(itemunitprice) * parseFloat(quantity));

        textLastPrice.value = parseFloat(lastprice).toFixed(2); // convert a value to a floating-point number and then format it to 2 decimal places.
        pricelist.lastprice = textLastPrice.value;  //binding value
        textLastPrice.style.border = "3px dashed green";
    } else {
        pricelist.quantity = null;
        pricelist.lastprice = null;

        textQuantity.style.border = "3px dashed red";
        textLastPrice.style.border = "1px solid #ced4da";
        textLastPrice.value = "";
    }

}


//function for received date

//get today's date
let currentDateforreceiveddate = new Date();

//create a copy for the minimum date (14 days ago)
let minDate = new Date(currentDateforreceiveddate);
minDate.setDate(currentDateforreceiveddate.getDate() - 14);

//create a copy for the maximum date (today)
let maxDate = new Date(currentDateforreceiveddate);
maxDate.setDate(currentDateforreceiveddate.getDate());

//function to convert Date object to YYYY-MM-DD format
function formatDateTOYMD(dataOb) {
    let year = dataOb.getFullYear();
    let month = dataOb.getMonth() + 1; //Months are [0-11];
    let day = dataOb.getDate();

    month = String(month).padStart(2, '0'); // → "07"   thani number ekak witharak thibena wita issarahata 0 add karanawa
    day = String(day).padStart(2, '0'); // → "04"       thani number ekak witharak thibena wita issarahata 0 add karanawa

    return year + "-" + month + "-" + day;

}

//set min and max values on the date input
dateDate.min = formatDateTOYMD(minDate);
dateDate.max = formatDateTOYMD(maxDate);



// define function for edit pricelist record
//  dataOb = represent this all value of relevent row
// index = identify which row is edited


//edit = form
// function define for pricelist refill
const priceListEdit = (dataOb, index) => {


    //set button visibility
    priceListButtonSubmit.style.visibility = "hidden";
    priceListButtonEdit.style.visibility = "visible";


    //direct set for text element
    dateDate.value = dataOb.validdate;
    //direct set for text element
    redateDate.value = dataOb.recceivedate;
    // this is dynamic. so values have as object dueto  
    selectSupplier.value = JSON.stringify(dataOb.supplier_id);
    selectPriceRequest.value = JSON.stringify(dataOb.pricerequest_id);
    selectStatus.value = JSON.stringify(dataOb.priceliststatus_id);
    textUnitPrice.value = dataOb.unitprice;
    textQuantity.value = dataOb.quantity;
    textLastPrice.value = dataOb.lastprice;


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


    // refference is keept by object and get this object convert to string. this is come to ram. again convert to object.this meet new reffernce in heap.
    //when follow twice above way. define as two objects 
    priceList = JSON.parse(JSON.stringify(dataOb));
    oldPriceList = JSON.parse(JSON.stringify(dataOb));



    //  when edit button click in table after open collapse
    //  define element
    $("#priceListFormCollapse").collapse("show");

}

// define function for delete pricelist record
//  dataOb = represent this all value of relevent row
// index = identify which row is deleted
const priceListDelete = (dataOb, index) => {       //pass dataOb and index from deleteFunction()
    console.log("Delete", dataOb, index);

    // errors not exisist
    // need to user confirmation
    let userConfirm = window.confirm("Are You Sure to delete Following Price List..?" +
        // add details of pricelist
        "\n Price List Valid Date : " + dataOb.validdate +      //direect pass dataOb.
        "\n Price List Receive Date : " + dataOb.recceivedate +
        "\n Price List Supplier : " + dataOb.supplier_id.name +         //get displayed property
        "\n Price List Price Request : " + dataOb.pricerequest_id.name +
        "\n Price List Status : " + dataOb.priceliststatus_id.name +         //get displayed property
        "\n Price List Unit Price : " + dataOb.unitprice +
        "\n Price List Quantity : " + dataOb.quantity +
        "\n Price List Last Price : " + dataOb.lastprice
        // "\n Price List Note : " + dataOb.note 


    );

    // whether check user confirm or not 
    if (userConfirm) {        //pass boolean
        // if user confirm == call post service for pass data object to backend
        //getHTTPServiceRequest() is defined in commonFunction
        let deleteResponse = getHTTPServiceRequest("/pricelist/delete", "DELETE", dataOb); //url,method,data object   -- dataOb awe udin pass karala thiyenne dataOb nisa 
        // if data object passed to backend
        if (deleteResponse == "OK") {

            window.alert("Delete Successfully");
            // object save database
            //  only refresh table
            refreshPriceListTable();
            //  only refresh form
            refreshPriceListForm();
            //  when submit button click in form after close collapse
            $("#priceListFormCollapse").collapse("hide");

        } else {
            // if data object not pass to backend it hasn't problem
            window.alert("Failed to Submit \n" + deleteResponse);
        }

    }


}

// define function for view/print supplier record
//  dataOb = represent this all value of relevent row
// index = identify which row is viewed
const priceListView = (dataOb, index) => {
    console.log("View", dataOb, index);


    // option 2

    tdpriceListNo.innerText = dataOb.pricelistno;
    tdpriceListReceiveDate.innerText = dataOb.recceivedate;
    tdpriceListSupplier.innerText = dataOb.supplier_id.name;
    tdpriceListPriceRequest.innerText = dataOb.pricerequest_id.name;
    tdpriceListStatus.innerText = dataOb.priceliststatus_id.name;
    tdpriceListUnitPrice.innerText = dataOb.unitprice;
    tdpriceListQuantity.innerText = dataOb.quantity;
    tdpriceListLasttPrice.innerText = dataOb.lastprice;


    // open model
    $("#priceListModalView").modal("show");


}

// define print function in modal
const buttonPrintRow = () => {

    // open a new tab from exisisting place
    let newWindow = window.open();
    //  change name in browser using js 
    let printView = "<head><title>Price List Management</title><link rel='stylesheet' href='bootstrap-5.2.3-dist/css/bootstrap.min.css'></head>" + "<body>" + priceListTableView.outerHTML + "</body>";
    newWindow.document.write(printView);

    // display print table 1500ms of time
    setInterval(() => {          //arrow function
        //   after 1500ms
        //   stop
        newWindow.stop();
        // print
        newWindow.print();
        // close  == when click cancel button auto redirect pricelist table
        newWindow.close();

    }, 1500)


}

// function define
const checkFormError = () => {
    // need to check all required properties
    let errors = "";

    if (pricelist.validdate == null) {
        errors = errors + "Please Select Valid Date ...! \n";
    }
    if (pricelist.recceivedate == null) {   //pricelist recceivedate null nam, exisiting errors thiyenawanam concate karanawa string new line ekak daala errors kiyana variable ekata assigin karanawa
        errors = errors + "Please Select Recive Date ...! \n";
    }
    if (pricelist.supplier_id == null) {
        errors = errors + "Please Select Supplier ...! \n";
    }
    if (pricelist.pricerequest_id == null) {
        errors = errors + "Please Select Price Request ...! \n";
    }
    // if (pricelist.item_id == null) { 
    //     errors = errors + "Please Select Item ...! \n";
    // }
    // status is object dueto set direct property 
    if (pricelist.priceliststatus_id == null) {
        errors = errors + "Please Enter Status ...! \n";
    }
    if (pricelist.unitprice == null) {
        errors = errors + "Please Enter Unit Price ...! \n";
    }
    if (pricelist.quantity == null) {
        errors = errors + "Please Enter Quantity ...! \n";
    }
    if (pricelist.lastprice == null) {
        errors = errors + "Please Enter Last Price ...! \n";
    }


    return errors; //errors thiyenawanam errors return karanawa. errors nathnam string return karanawa   290  let errors = "";
}

// supplier form submit event function
const buttonPriceListSubmit = () => {
    console.log(pricelist); //pricelist is object in frontend  

    // check form error for required element
    //  return error here
    let errors = checkFormError();
    if (errors == "") {
        // errors not exisist
        // need to user confirmation
        let userConfirm = window.confirm("Are You Sure to add Following Price List..?" +
            // add details of pricelist
            "\n Price List Valid Date : " + pricelist.validdate +
            "\n Price List Recceive Date : " + pricelist.recceivedate +
            "\n Price List Supplier : " + pricelist.supplier_id.name +
            "\n Price List Price List : " + pricelist.pricerequest_id.name +
            //"\n Price List Price List : " + pricelist.item_id.name + 
            "\n Price List Status : " + pricelist.priceliststatus_id.name +  //get displayed property
            "\n Price List Unit Price: " + pricelist.unitprice +
            "\n Price List Quantity : " + pricelist.quantity +
            "\n Price List Last Price : " + pricelist.lastprice

        );

        // whether check user confirm or not 
        if (userConfirm) {        //pass boolean
            // if user confirm == call post service for pass data object to backend
            //getHTTPServiceRequest() is defined in commonFunction
            let postResponse = getHTTPServiceRequest("/pricelist/insert", "POST", pricelist); //url,method,data object
            // if data object passed to backend
            if (postResponse == "OK") {
                window.alert("Save Successfully");
                // object save database
                //  only refresh table
                refreshPriceListTable();
                //  only refresh form
                refreshPriceListForm();
                //  when submit button click in form after close collapse
                $("#priceListFormCollapse").collapse("hide");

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

    // check present priceList and oldPriceList
    if (priceList != null && oldPriceList != null) {
        // there are two elements have to check updates (comparisson of old and new)
        if (priceList.validdate != oldPriceList.validdate) {
            updates = updates + "Valid Date is changed..! " + oldPriceList.validdate + " into " + priceList.validdate + "\n";
        }
        if (priceList.recceivedate != oldPriceList.recceivedate) {
            updates = updates + "Recieved Date is changed..! " + oldPriceList.recceivedate + " into " + priceList.recceivedate + "\n";
        }
        if (priceList.supplier_id.name != oldPriceList.supplier_id.name) {
            updates = updates + "Supplier is changed..! " + oldPriceList.supplier_id.name + " into " + priceList.supplier_id.name + "\n";
        }
        if (priceList.pricerequest_id.name != oldPriceList.pricerequest_id.name) {
            updates = updates + "Price Request is changed..! " + oldPriceList.pricerequest_id.name + " into " + priceList.pricerequest_id.name + "\n";
        }
        // if (priceList.item_id.name != oldPriceList.item_id.name) {
        //     updates = updates + "Item is changed..! " + oldPriceList.item_id.name + " into " + priceList.item_id.name + "\n";
        // }
        if (priceList.priceliststatus_id.name != oldPriceList.priceliststatus_id.name) {
            updates = updates + "Status is changed..! " + oldPriceList.priceliststatus_id.name + " into " + priceList.priceliststatus_id.name + "\n";
        }
        if (priceList.unitprice != oldPriceList.unitprice) {
            updates = updates + "Unit Price is changed..! " + oldPriceList.unitprice + " into " + priceList.unitprice + "\n";
        }
        if (priceList.quantity != oldPriceList.quantity) {
            updates = updates + "Quantity is changed..! " + oldPriceList.quantity + " into " + priceList.quantity + "\n";
        }
        if (priceList.lastprice != oldPriceList.lastprice) {
            updates = updates + "Last Price is changed..! " + oldPriceList.lastprice + " into " + priceList.lastprice + "\n";
        }
        // if (priceList.note != oldPriceList.note) {
        //     updates = updates + "Note is changed..! " + oldPriceList.note + " into " + priceList.note + "\n";
        // }

    }


    return updates;
}

// supplier form update event function
const buttonPriceListEdit = () => {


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
                let putResponse = getHTTPServiceRequest("/pricelist/update", "PUT", pricelist); //url,method,data object;
                // if data object passed to backend
                if (putResponse == "OK") {
                    window.alert("Update Successfully......!")
                    refreshPriceListForm();
                    //  when submit button click in form after close collapse
                    $("#priceListFormCollapse").collapse("hide");

                    refreshPriceListTable();
                }
            } else {
                window.alert("Failed to Update......!" + putResponse);
            }
        }
    } else {
        window.alert("Form has following error \n" + errors);
    }
}

// we create Object. it is pricelist so assign dataOb to pricelist  (end of pricelistEdit)


//price request ekata adala item eka item drop down eke select wiya yuthui
let selectPriceRequestElement = document.querySelector("#selectPriceRequest");
selectPriceRequestElement.addEventListener("change", () => {

    let PriceRequest = JSON.parse(selectPriceRequest.value);

    pricelist.pricerequest_id = JSON.parse(selectPriceRequestElement.value);

    textItem.value = PriceRequest.item_id.itemfullname;

    pricelist.item_id = PriceRequest.item_id;  //binding value
    textItem.style.border = "3px dashed green";
    selectPriceRequestElement.style.border = "3px dashed green";
});



//query / request variable

//text field eken value ekak ganne nam, elementId.value.id  
//drop down ekak name JSON.parse(elementId.value).object ekata relevent propertya access karanna oni.(id,name, code e adala property eka)
const filterSupplierOrderBySupplier = () => {
    let pricerequests = getServiceRequest('/pricerequest/getpricerequestbysupplier?supplierid=' + JSON.parse(selectSupplier.value).id) // aniwaryen json pass karanna oni dynamic drop down nisa. drop down static nam just value use karanna 
    fillDropDown(selectPriceRequest, "Select Supplier", pricerequests, "pricerequestno");
}