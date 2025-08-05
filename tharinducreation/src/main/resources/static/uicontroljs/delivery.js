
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

    refreshDeliveryTable();
    refreshDeliveryForm();



});


// refresh form
const refreshDeliveryForm = () => {

    //1 create global object
    // reason ==  2 define properties in created object (in validation)
    //  3 if value is valid and create property and value set to property within object (in validation)

    //delivery - main object
    delivery = new Object();
    //main object ekata list ekak add karala thamai inner for eke dewal add kare. emanisa list ekak enna oni ema list eka daanawa delivery.java wala
    delivery.deliveryHasCustomerInvoiceList = new Array();


    // should clean text element
    formDelivery.reset();

    // remove js validation colour for main form
    setDefualt([dateDate,selectStatus,selectVechicle,textareaNote]);


    selectStatus.style.border = "3px dashed green";

    //set button visibility
    deliveryButtonSubmit.style.visibility = "visible";
    deliveryButtonEdit.style.visibility = "hidden";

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



    //taking data to deliverystatus --  function is defined under commonFunction    
    const deliveryStatuses = getServiceRequest('deliverystatus/alldata');
    // reciving data from db to frontend

    //taking data to vechicle --  function is defined under commonFunction    
    const vechicles = getServiceRequest('vechicle/alldata');
    // reciving data from db to frontend


    fillDropDown(selectStatus, "Select Delivery Status", deliveryStatuses, "name");
    selectStatus.value = JSON.stringify(deliveryStatuses[0]); //selected value eka ganne string walin. emanisa JSON.stringify kare
    //value is binded to object
    delivery.deliverystatus_id = JSON.parse(selectStatus.value);

    fillDropDown(selectVechicle, "Select Vechicle", vechicles, "name");


    //main form eken inner form eka refresh karayi. 
    refreshDeliveryInnerForm();

}


//define function for check item exsistance ---- inner form eke thiyena item ekak item drop down eken nawatha select karanna bari wiya yuthui
const checkInoiceNoExt = () => {
    let selectedInvoiceNo = JSON.parse(selectInvoiceNo.value);
    //selectedInvoiceNo eka inner table ekata use karana list eke availableda balima
    //main eke thiyena list ekata map kara inner object eka. remove kirimata pera exsisting index eka soya ganima. map wenawada balanna on orderitem eken illa gannawa item id eka eyage id eka. indexOf walin balanawa pass karana dataOb eketh innawa item_id.id lesa
    let extIndex = delivery.deliveryHasCustomerInvoiceList.map(poinvoice => poinvoice.delivery_id.id).indexOf(selectedInvoiceNo.id);
    //if index is exsited
    if (extIndex > -1) {
        window.alert("Selected Invoice No already exisist...!");

        //call inner form
        refreshDeliveryInnerForm();
    } 

}

//define function for refresh inner form
const refreshDeliveryInnerForm = () => {
    //create object
    deliveryHasCustomerInvoice = new Object();


    //taking data to customerinvoice --  function is defined under commonFunction    
    const invoices = getServiceRequest('/customerinvoice/alldata');
    // reciving data from db to frontend

    fillDropDownTwo(selectInvoiceNo, "Select Invoice No", invoices, "itemno", "itemfullname");

    //inner form edit wimedi item eka unable kara yuthui
    selectItem.disabled = "";

    //item eka dynamic value nisai clean kare naththe
   
    // remove js validation colour for main form
    setDefualt([selectItem, textUnitPrice, textQuantity, textLinePrice]);

    deliveryInnerButtonEdit.style.visibility = "hidden";
    deliveryInnerButtonSubmit.style.visibility = "visible";

    //refresh inner table


    // data types
    // string  = string / date / number
    // function = object / array / boolean
    //decimal = price
    let columnList = [
        { columnName: getItem, dataType: "function" },  // function name use for columnName. item is object. so dataType is function
        { columnName: "unitprice", dataType: "decimal" },
        { columnName: "quantity", dataType: "decimal" },
        { columnName: "lineprice", dataType: "decimal" }

    ];


    // call fillDataIntoInnerTable function(tableBodyId ,dataList,columnList,editFunction, deleteFunction,viewFunction)
    //  ok this both fillDataIntoTableOne & fillDataIntoTableTwo
    fillDataIntoInnerTableTwo(tableCustomerorderInnerBody, customerorder.customerorderHasItemList, columnList, editCustomerOrderInnerFunction, deleteCustomerOrderInnerFunction, true); //these last two should define
    // buttonvisibility default value is true. if not need to visible I can add false before end of paranthase

   

}

const getItem = (dataOb, index) => {
    return dataOb.item_id.name;
}



const buttonCustomerorderInnerSubmit = () => {
    console.log(customerorderHasItem);
    // need to user confirmation
    let userConfirm = window.confirm("Are You Sure to add Following Item..?" +
        // add details of Customer Order
        "\n Customer Order Item : " + customerorderHasItem.item_id.itemfullname +   //get displayed property
        "\n Customer Order Unit Price : " + customerorderHasItem.unitprice +
        "\n Customer Order Quantity : " + customerorderHasItem.quantity +
        "\n Customer Order Line Price : " + customerorderHasItem.lineprice
    );
    // whether check user confirm or not 
    if (userConfirm) {        //pass boolean
        window.alert("Item Added Successfully");
        //main eke thiyena list ekata push kara inner object eka
        //customerorder object eka customerorderHasItemList ekata push karanawa customerorderHasItem inner object ekata
        customerorder.customerorderHasItemList.push(customerorderHasItem);
        //call inner form      
        refreshCustomerOrderInnerForm();   
    }


}



//define function for inner Edit
const buttonCustomerorderInnerEdit = () => {
    console.log(customerorderHasItem);

    if (customerorderHasItem.quantity != oldCustomerorderHasItem.quantity) {
        // need to user confirmation
        let userConfirm = window.confirm("Are You Sure to Update Following Changes ..?");
        // whether check user confirm or not 
        if (userConfirm) {   //pass boolean
            window.alert("Updated Successfully");
            //customerorderHasItem object eka assign karanawa customerorder.customerorderHasItemList eka innerFormIndex array ekata
            //editPurchaseOrderInnerFunction wala thiyena index eka assign karala thiyenawa, innerFormIndex ekata 
            customerorder.customerorderHasItemList[innerFormIndex] = customerorderHasItem; //innerFormIndex meya liwwa editCustomerOrderInnerFunction = () =>{} yatathe
            //call inner form
            refreshCustomerOrderInnerForm();
        } else {
            window.alert("Form hasn't any Changes.....!");
        }

    }
}


const editCustomerOrderInnerFunction = (dataOb, index) => {
    innerFormIndex = index;  //meya assign kara buttonCustomerorderInnerEdit = () =>{} yatathe

    customerorderHasItem = JSON.parse(JSON.stringify(dataOb));
    oldCustomerorderHasItem = JSON.parse(JSON.stringify(dataOb));

    //taking data to item --  function is defined under commonFunction    
    items = getServiceRequest('/item/list'); // item/list list eken karanne awashya data witharak genwima
    // reciving data from db to frontend

    fillDropDownTwo(selectItem, "Select Item", items, "itemno", "name", customerorderHasItem.item_id.itemno);


    //inner form edit wimedi item eka unable kara yuthui
    selectItem.disabled = "disabled";
    //item eka dynamic value nisai clean kare naththe
    textUnitPrice.value = parseFloat(customerorderHasItem.unitprice);
    textQuantity.value = customerorderHasItem.quantity;
    textLinePrice.value = parseFloat(customerorderHasItem.lineprice);


    customerorderInnerButtonEdit.style.visibility = "visible";
    customerorderInnerButtonSubmit.style.visibility = "hidden";
}
const deleteCustomerOrderInnerFunction = (dataOb, index) => {  
    console.log(customerorderHasItem);
    // need to user confirmation
    let userConfirm = window.confirm("Are You Sure to Remove Following Item..?" +
        // add details of Customer Order
        "\n Customer Order Item : " + dataOb.item_id.name +   //get displayed property
        "\n Customer Order Unit Price : " + dataOb.unitprice +
        "\n Customer Order Quantity : " + dataOb.quantity +
        "\n Customer Order Line Price : " + dataOb.lineprice
    );
    // whether check user confirm or not 
    if (userConfirm) {        //pass boolean
        window.alert("Item Remove Successfully");
        //main eke thiyena list ekata map kara inner object eka. remove kirimata pera exsisting index eka soya ganima. map wenawada balanna on orderitem eken illa gannawa item id eka eyage id eka. indexOf walin balanawa pass karana dataOb eketh innawa item_id.id lesa
        let extIndex = customerorder.customerorderHasItemList.map(orderitem => orderitem.item_id.id).indexOf(dataOb.item_id.id);
        //if notequal extIndex -1
        if (extIndex != -1) {
            //me list eken remove karanawa exsisting index eke sita 1 k
            customerorder.customerorderHasItemList.splice(extIndex, 1);  

        }
        //call inner form

        refreshCustomerOrderInnerForm();   
    }
}



// refresh table area
// create a function dueto refresh table area submit,update,delete 

const refreshDeliveryTable = () => {

    //taking data to delivery --  function is defined under commonFunction     
    let deliveries = getServiceRequest('/delivery/alldata');
    // reciving data from db to frontend - common function


    // data types
    // string  = string / date / number
    // function = object / array / boolean
    //decimal = price
    let columnList = [
        { columnName: "deliveryno", dataType: "string" },
        { columnName: "deliverydate", dataType: "string" },
         { columnName: getDeliveryVechicle, dataType: "function" },  // function name use for columnName. vechicle is object. so dataType is function
        { columnName: getDeliveryStatus, dataType: "function" },  // function name use for columnName. status is object. so dataType is function
      
    ];


    // call fillDataIntoTable function(tableBodyId ,dataList ,editFunction, deleteFunction, viewFunction)
    //  ok this both fillDataIntoTableOne & fillDataIntoTableTwo
    fillDataIntoTableThree(tableDeliveryBody, deliveries, columnList, deliveryEdit, deliveryDelete, deliveryView); //these last three should define
    // buttonvisibility default value is true. if not need to visible I can add false before end of paranthase


    // fillDataIntoTableThree(tableDeliveryBody,deliveries , columnList,true);

    // this option use after fill data into table
    //identify table in jQuery and call function of DataTable 
    $('#tableDelivery').DataTable();

}

// define function
const getDeliveryVechicle = (dataOb) => {
    return dataOb.vehicle_id.name;
}


// define function
// call columnName and pass to it dataOb
const getDeliveryStatus = (dataOb) => {

    //if value is equale to Pending
    if (dataOb.deliverystatus_id.name == "Deliverd") {
        //if value is equale to Pending it should background color is green and p-2   
        return "<p class ='p-2 bg-success fw-bold text-center'>" + dataOb.deliverystatus_id.name;
    }
    //if value is equale to Not-Deliverd
    if (dataOb.deliverystatus_id.name == "Not-Deliverd") {
        //if value is equale to Not Deliverd it should background color is red and p-2   
        return "<p class ='p-2 bg-danger fw-bold text-center'>" + dataOb.deliverystatus_id.name;
    }
   
}

// define function
// call columnName and pass to it dataOb
const getDeliveryCustomerInvoiceList = (dataOb) => {
    return dataOb.item_id.name;
}

// define function for edit delivery record
//  dataOb = represent this all value of relevent row
// index = identify which row is edited


//edit = form
// function define for delivery refill
const deliveryEdit = (dataOb, index) => {


    //set button visibility 
    deliveryButtonEdit.style.visibility = "visible";
    deliveryButtonSubmit.style.visibility = "hidden";


    //direct set for text element
    dateDate.value = dataOb.deliverydate;
    // this is dynamic. so values have as object dueto        
    selectStatus.value = JSON.stringify(dataOb.deliverystatus_id);
    selectVechicle.value = JSON.stringify(dataOb.vehicle_id);
   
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
    delivery = JSON.parse(JSON.stringify(dataOb));
    oldDelivery = JSON.parse(JSON.stringify(dataOb));



    //  when edit button click in table after open collapse
    //  define element
    $("#deliveryFormCollapse").collapse("show");

}



// define function for delete delivery record
//  dataOb = represent this all value of relevent row
// index = identify which row is deleted
const deliveryDelete = (dataOb, index) => {       //pass dataOb and index from deleteFunction()
    console.log("Delete", dataOb, index);

    // errors not exisist
    // need to user confirmation
    let userConfirm = window.confirm("Are You Sure to delete Following Delivery ..?" +
        // add details of delivery
        "\n Delivery Delivered Date : " + dataOb.deliverydate +      //direect pass dataOb
        "\n Delivery Status : " + dataOb.deliverystatus_id.name +    //get displayed property
        "\n Delivery Vechicle : " + dataOb.vehicle_id.name +    //get displayed property
        "\n  Delivery Note : " + dataOb.note

    );

    // whether check user confirm or not 
    if (userConfirm) {        //pass boolean
        // if user confirm == call post service for pass data object to backend
        //getHTTPServiceRequest() is defined in commonFunction
        let deleteResponse = getHTTPServiceRequest("/delivery/delete", "DELETE", dataOb); //url,method,data object   -- dataOb awe udin pass karala thiyenne dataOb nisa 
        // if data object passed to backend
        if (deleteResponse == "OK") {

            window.alert("Delete Successfully");
            // object save database
            //  only refresh table
            refreshDeliveryTable();
            //  only refresh form
            refreshDeliveryForm();
            //  when submit button click in form after close collapse
            $("#deliveryFormCollapse").collapse("hide");

        } else {
            // if data object not pass to backend it hasn't problem
            window.alert("Failed to Submit \n" + deleteResponse);
        }

    }

}

// define function for view/print delivery record
//  dataOb = represent this all value of relevent row
// index = identify which row is viewed
const deliveryView = (dataOb, index) => {
    console.log("View", dataOb, index);


    // option 2

    tdDeliveryNo.innerText = dataOb.deliveryno;
    tdDeliveryDeliveredDate.innerText = dataOb.deliverydate;
    tdDeliveryVechicle.innerText = dataOb.vehicle_id.name;
    tdDeliveryStatus.innerText = dataOb.deliverystatus_id.name;

    // open model
    $("#deliveryModalView").modal("show");


}

// define print function in modal
const buttonPrintRow = () => {

    // open a new tab from exisisting place
    let newWindow = window.open();
    //  change name in browser using js 
    let printView = "<head><title>Delivey Management</title><link rel='stylesheet' href='bootstrap-5.2.3-dist/css/bootstrap.min.css'></head>" + "<body>" + deliveryTableView.outerHTML + "</body>";
    newWindow.document.write(printView);

    // display print table 1500ms of time
    setInterval(() => {          //arrow function
        //   after 1500ms
        //   stop
        newWindow.stop();
        // print
        newWindow.print();
        // close  == when click cancel button auto redirect customerorder table
        newWindow.close();

    }, 1500)


}


// function define
const checkFormError = () => {
    // need to check all required properties
    let errors = "";

    if (delivery.deliverydate == null) {
        errors = errors + "Please Enter Delivery Date ...! \n"; //delivery deliverydate null nam, exisiting errors thiyenawanam concate karanawa string new line ekak daala errors kiyana variable ekata assigin karanawa.
    }
    // status is object dueto set direct property 
    if (delivery.deliverystatus_id == null) {
        errors = errors + "Please Select Delivery Status ...! \n";
    }
    if (delivery.vehicle_id == null) {
        errors = errors + "Please Enter Delivery Vechicle ...! \n";
    }
    if (delivery.deliveryHasCustomerInvoiceList.length == 0) {
        errors = errors + "Please Select Delivery Invoive No ...! \n";
    }


    return errors; //errors thiyenawanam errors return karanawa. errors nathnam sring return karanawa   359  let errors = "";
}

// delivery form submit event function
const buttonDeliverySubmit = () => {
    console.log(delivery); //delivery is object in frontend

    // check form error for required element
    //  return error here
    let errors = checkFormError();
    if (errors == "") {
        // errors not exisist
        // need to user confirmation
        let userConfirm = window.confirm("Are You Sure to add Following Delivery..?" +
            // add details of delivery
            "\n Delivery Date  : " + delivery.deliverydate +
            "\n Delivery Status : " + delivery.deliverystatus_id.name + //get displayed property
            "\n Delivery Vechicle : " + delivery.vehicle_id.name 

        );

        // whether check user confirm or not 
        if (userConfirm) {        //pass boolean       
            // if user confirm == call post service for pass data object to backend
            //getHTTPServiceRequest() is defined in commonFunction
            let postResponse = getHTTPServiceRequest("/delivery/insert", "POST", delivery); //url,method,data object
            // if data object passed to backend
            if (postResponse == "OK") {
                window.alert("Save Successfully");
                // object save database
                //  only refresh table
                refreshDeliveryTable();
                //  only refresh form
                refreshDeliveryForm();
                //  when submit button click in form after close collapse
                $("#deliveryFormCollapse").collapse("hide");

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

    // check present delivery and oldDelivery
    if (delivery != null && oldDelivery != null) {
        // there are two elements have to check updates (comparisson of old and new)
        if (delivery.deliverydate != oldDelivery.deliverydate) {
            updates = updates + "Delivered Date is changed..! " + oldDelivery.deliverydate + " into " + delivery.deliverydate + "\n";
        }
        if (delivery.deliverystatus_id.name != oldDelivery.deliverystatus_id.name) {
            updates = updates + "Delivered Date is changed..! " + oldDelivery.deliverystatus_id.name + " into " + delivery.deliverystatus_id.name + "\n";
        }
        if (delivery.vehicle_id.name != oldDelivery.vehicle_id.name) {
            updates = updates + "Vechicle is changed..! " + oldDelivery.vehicle_id.name + " into " + delivery.vehicle_id.name + "\n";
        }
        if (delivery.note != oldDelivery.note) {
            updates = updates + "Note is changed..! " + oldDelivery.note + " into " + delivery.note + "\n";
        }
    }


    return updates;
}

// delivery form update event function
const buttonDeliveryEdit = () => {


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
                let putResponse = getHTTPServiceRequest("/delivery/update", "PUT", delivery); //url,method,data object;
                // if data object passed to backend
                if (putResponse == "OK") {
                    window.alert("Update Successfully......!")
                    refreshDeliveryForm();
                    //  when submit button click in form after close collapse
                    $("#deliveryFormCollapse").collapse("hide");

                    refreshDeliveryTable();
                }
            } else {
                window.alert("Failed to Update......!" + putResponse);
            }
        }
    } else {
        window.alert("Form has following error \n" + errors);
    }
}


// we create Object. it is delivery so assign dataOb to delivery (end of deliveryEdit)
