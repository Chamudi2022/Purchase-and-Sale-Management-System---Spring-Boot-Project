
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

    refreshCustomerOrderTable();
    refreshCustomerOrderForm();



});


// refresh form
const refreshCustomerOrderForm = () => {

    //1 create global object
    // reason ==  2 define properties in created object (in validation)
    //  3 if value is valid and create property and value set to property within object (in validation)

    //customerorder - main object
    customerorder = new Object();
    //main object ekata list ekak add karala thamai inner for eke dewal add kare. emanisa list ekak enna oni ema list eka daanawa customerOrder.java wala
    customerorder.customerorderHasItemList = new Array();


    // should clean text element
    formCustomerOrder.reset();

    // remove js validation colour for main form
    setDefualt([dateDate,textMobileNo,selectStatus, selectCustomer, selectPayType, selectItem, textTotalAmount]);


    selectStatus.style.border = "3px dashed green";

    //set button visibility
    customerorderButtonSubmit.style.visibility = "visible";
    customerorderButtonEdit.style.visibility = "hidden";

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
    if (currentDay < 10) {  //currentDay eka 10 ta wada kudainam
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



    //taking data to customerorderstatus --  function is defined under commonFunction    
    const customerorderStatuses = getServiceRequest('customerorderstatus/alldata');
    // reciving data from db to frontend

    //taking data to customerpaytype --  function is defined under commonFunction    
    const customerpaytypes = getServiceRequest('customerpaytype/alldata');
    // reciving data from db to frontend

    //taking data to customer --  function is defined under commonFunction    
    const customers = getServiceRequest('customer/alldata');
    // reciving data from db to frontend


    fillDropDown(selectStatus, "Select Customer Order Status", customerorderStatuses, "name");
    selectStatus.value = JSON.stringify(customerorderStatuses[4]); //selected value eka ganne string walin. emanisa JSON.stringify kare
    //value is binded to object
    customerorder.customerorderstatus_id = JSON.parse(selectStatus.value);

    fillDropDown(selectPayType, "Select Pay Type", customerpaytypes, "name");

    fillDropDown(selectCustomer, "Select Customer", customers, "name");



    //main form eken inner form eka refresh karayi. 
    refreshCustomerOrderInnerForm();

}


//define function for check item exsistance ---- inner form eke thiyena item ekak item drop down eken nawatha select karanna bari wiya yuthui
const checkItemExt = () => {
    let selectedItem = JSON.parse(selectItem.value);
    //selectedItem eka inner table ekata use karana list eke availableda balima
    //main eke thiyena list ekata map kara inner object eka. remove kirimata pera exsisting index eka soya ganima. map wenawada balanna on orderitem eken illa gannawa item id eka eyage id eka. indexOf walin balanawa pass karana dataOb eketh innawa item_id.id lesa
    let extIndex = customerorder.customerorderHasItemList.map(poitem => poitem.item_id.id).indexOf(selectedItem.id);
    //if index is exsited
    if (extIndex > -1) {
        window.alert("Selected Item already exisist...!");

        //call inner form
        refreshCustomerOrderInnerForm();
    } else {  //if index isn't exsited
        //item ekata adala price eka auto ganima
        textUnitPrice.value = parseFloat(selectItem.purchaseprice).toFixed(2); //item eke thiyena purchaseprice
        customerorderHasItem.unitPrice = parseFloat(textUnitPrice.value).toFixed(2);
        textUnitPrice.style.border = "3px dotted green";
    }


}

//define function for refresh inner form
const refreshCustomerOrderInnerForm = () => {
    //create object
    customerorderHasItem = new Object();


    //taking data to item --  function is defined under commonFunction    
    const items = getServiceRequest('/item/alldata');
    // reciving data from db to frontend

    fillDropDownTwo(selectItem, "Select Item", items, "itemno", "itemfullname");

    //inner form edit wimedi item eka unable kara yuthui
    selectItem.disabled = "";

    //item eka dynamic value nisai clean kare naththe
    textUnitPrice.value = "";
    textUnitPrice.disabled = "disabled";
    textQuantity.value = "";
    textLinePrice.value = "";
    textLinePrice.disabled = "disabled";
    // remove js validation colour for main form
    setDefualt([selectItem, textUnitPrice, textQuantity, textLinePrice]);

    customerorderInnerButtonEdit.style.visibility = "hidden";
    customerorderInnerButtonSubmit.style.visibility = "visible";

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

    let totalAmount = 0.00;
    for (const orderitem of customerorder.customerorderHasItemList) {
        totalAmount = parseFloat(totalAmount) + parseFloat(orderitem.lineprice);
    }
    if (totalAmount != 0.00) {
        textTotalAmount.value = totalAmount.toFixed(2);
        customerorder.totalamount = textTotalAmount.value;
        textTotalAmount.style.border = "3px dashed green";
    }

}

const getItem = (dataOb, index) => {
    return dataOb.item_id.itemfullname;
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


//define function for generateLinePrice
const generateLinePrice = () => {
    if (textQuantity.value > 0) {
        let quantity = textQuantity.value; //get value of the quantity
        let unitPrice = textUnitPrice.value; //get value of the unit price
        let linePrice = (parseFloat(unitPrice) * parseFloat(quantity));

        textLinePrice.value = parseFloat(linePrice).toFixed(2); // convert a value to a floating-point number and then format it to 2 decimal places.
        customerorderHasItem.lineprice = textLinePrice.value;  //binding value 
        textLinePrice.style.border = "3px dashed green";
    } else {
        customerorderHasItem.quantity = null;
        customerorderHasItem.lineprice = null;

        textQuantity.style.border = "3px dashed red";
        textLinePrice.style.border = "1px solid #ced4da";
        textLinePrice.value = "";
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

    fillDropDownTwo(selectItem, "Select Item", items, "itemno", "itemfullname", customerorderHasItem.item_id.itemno);

    // customer order module eke Customer Pay Type eka lesa Cash select karoth, customer order form eka submit karata passe customer Payment module eke pay type eka cash lesa select wiya yuthui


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
        "\n Customer Order Item : " + dataOb.item_id.itemfullname +   //get displayed property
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

const refreshCustomerOrderTable = () => {

    //taking data to customerorder --  function is defined under commonFunction     
    let customerorders = getServiceRequest('/customerorder/alldata');
    // reciving data from db to frontend - common function


    // data types
    // string  = string / date / number
    // function = object / array / boolean
    //decimal = price
    let columnList = [
        // { columnName: "deliveryname", dataType: "string" },
        // { columnName: "deliveryaddress", dataType: "string" },
        { columnName: "mobileno", dataType: "string" },
        { columnName: getcustomername, dataType: "function" },
        { columnName: getcustomerpaytype, dataType: "function" },
        { columnName: "totalamount", dataType: "decimal" },
        { columnName: getCustomerOrderStatus, dataType: "function" }  // function name use for columnName. status is object. so dataType is function
    ];


    // call fillDataIntoTable function(tableBodyId ,dataList ,editFunction, deleteFunction, viewFunction)
    //  ok this both fillDataIntoTableOne & fillDataIntoTableTwo
    fillDataIntoTableThree(tableCustomerorderBody, customerorders, columnList, customerorderEdit, customerorderDelete, customerorderView); //these last three should define
    // buttonvisibility default value is true. if not need to visible I can add false before end of paranthase


    // fillDataIntoTableThree(tableCustomerorderBody,customerorders , columnList,true);

    // this option use after fill data into table
    //identify table in jQuery and call function of DataTable 
    $('#tableCustomerorder').DataTable();

}

// define function
const getcustomername = (dataOb) => {
    return dataOb.customer_id.name;
}

// define function
const getcustomerpaytype = (dataOb) => {
    return dataOb.customerpaytype_id.name;
}

// define function
// call columnName and pass to it dataOb
const getCustomerOrderStatus = (dataOb) => {

    //if value is equale to Pending
    if (dataOb.customerorderstatus_id.name == "Pending") {
        //if value is equale to Pending it should background color is green and p-2   
        return "<p class ='p-2 bg-success fw-bold text-center'>" + dataOb.customerorderstatus_id.name;
    }

    //if value is equale to Received
    if (dataOb.customerorderstatus_id.name == "Received") {
        //if value is equale to Received it should background color is yellow and p-2   
        return "<p class ='p-2 bg-warning fw-bold text-center'>" + dataOb.customerorderstatus_id.name;
    }

    //if value is equale to Completed
    if (dataOb.customerorderstatus_id.name == "Completed") {
        //if value is equale to Completed it should background color is red and p-2   
        return "<p class ='p-2 bg-danger fw-bold text-center'>" + dataOb.customerorderstatus_id.name;
    }
    //if value is equale to Canceled
    if (dataOb.customerorderstatus_id.name == "Canceled") {
        //if value is equale to Canceled it should background color is red and p-2   
        return "<p class ='p-2 bg-danger fw-bold text-center'>" + dataOb.customerorderstatus_id.name;
    }
    //if value is equale to Deleted
    if (dataOb.customerorderstatus_id.name == "Deleted") {
        //if value is equale to Deleted it should background color is red and p-2   
        return "<p class ='p-2 bg-danger fw-bold text-center'>" + dataOb.customerorderstatus_id.name;
    }
}

// define function
// call columnName and pass to it dataOb
const getCustomerOrderItemList = (dataOb) => {
    return dataOb.item_id.itemfullname;
}

// define function for edit customerorder record
//  dataOb = represent this all value of relevent row
// index = identify which row is edited


//edit = form
// function define for customerorder refill
const customerorderEdit = (dataOb, index) => {


    //set button visibility 
    customerorderButtonEdit.style.visibility = "visible";
    customerorderButtonSubmit.style.visibility = "hidden";


    //direct set for text element
    dateDate.value = dataOb.requireddate;
    //direct set for text element
    // textDeliveryName.value = dataOb.deliveryname
    // textareaAddress.value = dataOb.deliveryaddress;
    textMobileNo.value = dataOb.mobileno;
    textLandNo.value = dataOb.landno;
    // this is dynamic. so values have as object dueto        
    selectStatus.value = JSON.stringify(dataOb.customerorderstatus_id);
    selectCustomer.value = JSON.stringify(dataOb.customer_id);
    selectPayType.value = JSON.stringify(dataOb.customerpaytype_id);
    textTotalAmount.value = dataOb.totalamount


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
    customerorder = JSON.parse(JSON.stringify(dataOb));
    oldCustomerorder = JSON.parse(JSON.stringify(dataOb));



    //  when edit button click in table after open collapse
    //  define element
    $("#customerOrderFormCollapse").collapse("show");

}



// define function for delete customerorder record
//  dataOb = represent this all value of relevent row
// index = identify which row is deleted
const customerorderDelete = (dataOb, index) => {       //pass dataOb and index from deleteFunction()
    console.log("Delete", dataOb, index);

    // errors not exisist
    // need to user confirmation
    let userConfirm = window.confirm("Are You Sure to delete Following Customer Order..?" +
        // add details of customerorder
        "\n Customer Order Required Date : " + dataOb.requireddate +      //direect pass dataOb
        // "\n Customer Order Delivery Name : " + dataOb.deliveryname +
        // "\n Customer Order Delivery Address : " + dataOb.deliveryaddress  +
        "\n Customer Order Mobile : " + dataOb.mobileno +
        "\n Customer Order Status : " + dataOb.customerorderstatus_id.name +    //get displayed property
        "\n Customer Order Customer : " + dataOb.customer_id.name +
        "\n Customer Order Pay Type : " + dataOb.customerpaytype_id.name +
        "\n Customer Order Total Amount : " + dataOb.totalamount 
        // "\n Customer Order Note : " + dataOb.note

    );

    // whether check user confirm or not 
    if (userConfirm) {        //pass boolean
        // if user confirm == call post service for pass data object to backend
        //getHTTPServiceRequest() is defined in commonFunction
        let deleteResponse = getHTTPServiceRequest("/customerorder/delete", "DELETE", dataOb); //url,method,data object   -- dataOb awe udin pass karala thiyenne dataOb nisa 
        // if data object passed to backend
        if (deleteResponse == "OK") {

            window.alert("Delete Successfully");
            // object save database
            //  only refresh table
            refreshCustomerOrderTable();
            //  only refresh form
            refreshCustomerorderForm();
            //  when submit button click in form after close collapse
            $("#customerOrderFormCollapse").collapse("hide");

        } else {
            // if data object not pass to backend it hasn't problem
            window.alert("Failed to Submit \n" + deleteResponse);
        }

    }

}

// define function for view/print customerorder record
//  dataOb = represent this all value of relevent row
// index = identify which row is viewed
const customerorderView = (dataOb, index) => {
    console.log("View", dataOb, index);


    // option 2

    tdCustomerOrderNo.innerText = dataOb.customerorderno;
    tdCustomerOrderRequiredDate.innerText = dataOb.requireddate;
    // tdCustomerOrderDeliveryName.innerText = dataOb.deliveryname;
    // tdCustomerOrderDeliveryAddress.innerText = dataOb.deliveryaddress;
    tdCustomerOrderMobile.innerText = dataOb.mobileno;
    tdCustomerOrderStatus.innerText = dataOb.customerorderstatus_id.name;
    tdCustomerOrderCustomer.innerText = dataOb.customer_id.name;
    tdCustomerOrderPayType.innerText = dataOb.customerpaytype_id.name;
    tdCustomerOrderTotalAmount.innerText = dataOb.totalamount;

    //inner table eka view form ekata ganima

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
    fillDataIntoInnerTableTwo(tablePrintCustomerorderInnerBody, dataOb.customerorderHasItemList, columnList, editCustomerOrderInnerFunction, deleteCustomerOrderInnerFunction, false); //these last two should define
    // buttonvisibility default value is true. if not need to visible I can add false before end of paranthase

    // open model
    $("#customerorderModalView").modal("show");


}

// define print function in modal
const buttonPrintRow = () => {

    // open a new tab from exisisting place
    let newWindow = window.open();
    //  change name in browser using js 
    let printView = "<head><title>Customer Order Management</title><link rel='stylesheet' href='bootstrap-5.2.3-dist/css/bootstrap.min.css'></head>" + "<body>" + customerorderTableView.outerHTML + "</body>";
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

    if (customerorder.requireddate == null) {
        errors = errors + "Please Enter Required Date ...! \n";
    }
    // if (customerorder.deliveryname == null) {
    //     errors = errors + "Please Enter Delivery Name ...! \n";
    // }
    // if (customerorder.deliveryaddress == null) {
    //     errors = errors + "Please Enter Delivery Address ...! \n";
    // }
    if (customerorder.mobileno == null) {  //customerorder mobileno null nam, exisiting errors thiyenawanam concate karanawa string new line ekak daala errors kiyana variable ekata assigin karanawa.
        errors = errors + "Please Select Mobile No ...! \n";
    }
    // status is object dueto set direct property 
    if (customerorder.customerorderstatus_id == null) {
        errors = errors + "Please Select Status ...! \n";
    }
    if (customerorder.customer_id == null) {
        errors = errors + "Please Select Customer ...! \n";
    }
    if (customerorder.customerpaytype_id == null) {
        errors = errors + "Please Select Customer Pay Type ...! \n";
    }
    if (customerorder.totalamount == null) {
        errors = errors + "Please Enter Total Amount ...! \n";
    }
    if (customerorder.customerorderHasItemList.length == 0) {
        errors = errors + "Please Select Customer Order Item...! \n";
    }


    return errors; //errors thiyenawanam errors return karanawa. errors nathnam sring return karanawa   359  let errors = "";
}

// customerorder form submit event function
const buttonCustomerorderSubmit = () => {
    console.log(customerorder); //customerorder is object in frontend

    // check form error for required element
    //  return error here
    let errors = checkFormError();
    if (errors == "") {
        // errors not exisist
        // need to user confirmation
        let userConfirm = window.confirm("Are You Sure to add Following Customer Order..?" +
            // add details of customerorder
            "\n Customer Order Required Date  : " + customerorder.requireddate +
            // "\n Customer Order Delivery Name : " + customerorder.deliveryname +
            // "\n Customer Order Delivery Address : " + customerorder.deliveryaddress +
            "\n Customer Order Mobile No : " + customerorder.mobileno +
            "\n Customer Order Status : " + customerorder.customerorderstatus_id.name + //get displayed property
            "\n Customer Order Customer : " + customerorder.customer_id.name +
            "\n Customer Order Pay Type : " + customerorder.customerpaytype_id.name +
            "\n Customer Order Total Amount : " + customerorder.totalamount

        );

        // whether check user confirm or not 
        if (userConfirm) {        //pass boolean       
            // if user confirm == call post service for pass data object to backend
            //getHTTPServiceRequest() is defined in commonFunction
            let postResponse = getHTTPServiceRequest("/customerorder/insert", "POST", customerorder); //url,method,data object
            // if data object passed to backend
            if (postResponse == "OK") {
                window.alert("Save Successfully");
                // object save database
                //  only refresh table
                refreshCustomerOrderTable();
                //  only refresh form
                refreshCustomerOrderForm();
                //  when submit button click in form after close collapse
                $("#customerorderFormCollapse").collapse("hide");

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

    // check present customerorder and oldCustomerorder
    if (customerorder != null && oldCustomerorder != null) {
        // there are two elements have to check updates (comparisson of old and new)
        if (customerorder.requireddate != oldCustomerorder.requireddate) {
            updates = updates + "Required Date is changed..! " + oldCustomerorder.requireddate + " into " + customerorder.requireddate + "\n";
        }
        // if (customerorder.deliveryname != oldCustomerorder.deliveryname) {
        //     updates = updates + "Customer Order is changed..! " + oldCustomerorder.deliveryname + " into " + customerorder.deliveryname + "\n";
        // }
        // if (customerorder.deliveryaddress != oldCustomerorder.deliveryaddress) {
        //     updates = updates + "Delivery Address is changed..! " + oldCustomerorder.deliveryaddress + " into " + customerorder.deliveryaddress + "\n";
        // }
        if (customerorder.mobileno != oldCustomerorder.mobileno) {
            updates = updates + "Mobile No is changed..! " + oldCustomerorder.mobileno + " into " + customerorder.mobileno + "\n";
        }
        if (customerorder.customerorderstatus_id.name != oldCustomerorder.customerorderstatus_id.name) {
            updates = updates + "Status is changed..! " + oldCustomerorder.customerorderstatus_id.name + " into " + customerorder.customerorderstatus_id.name + "\n";
        }
        if (customerorder.customer_id.name != oldCustomerorder.customer_id.name) {
            updates = updates + "Customer is changed..! " + oldCustomerorder.customer_id.name + " into " + customerorder.customer_id.name + "\n";
        }
        if (customerorder.customerpaytype_id.name != oldCustomerorder.customerpaytype_id.name) {
            updates = updates + "Customer Pay Type is changed..! " + oldCustomerorder.customerpaytype_id.name + " into " + customerorder.customerpaytype_id.name + "\n";
        }
        if (customerorder.totalamount != oldCustomerorder.totalamount) {
            updates = updates + "Total Amount is changed..! " + oldCustomerorder.totalamount + " into " + customerorder.totalamount + "\n";
        }
    }


    return updates;
}

// customerorder form update event function
const buttonCustomerorderEdit = () => {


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
                let putResponse = getHTTPServiceRequest("/customerorder/update", "PUT", customerorder); //url,method,data object;
                // if data object passed to backend
                if (putResponse == "OK") {
                    window.alert("Update Successfully......!")
                    refreshCustomerOrderForm();
                    //  when submit button click in form after close collapse
                    $("#customerOrderFormCollapse").collapse("hide");

                    refreshCustomerOrderTable();
                }
            } else {
                window.alert("Failed to Update......!" + putResponse);
            }
        }
    } else {
        window.alert("Form has following error \n" + errors);
    }
}


// we create Object. it is customerorder so assign dataOb to customerorder  (end of customerorderEdit)


