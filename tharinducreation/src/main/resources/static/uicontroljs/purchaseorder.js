// after browser refresh, just table is refresh

// after submit, just only table area is refresh
// after update, just only table area is refresh
// after delete, just only table area is refresh

// browser load event
// dueto use window event, we can link js file head or body 
window.addEventListener("load", () => {
    // console.log("browser load Event");

    // enabled type and serach using select2 library. selectItem is id of item attribute in purchaseorder.html
    $('#selectItem').select2({
        theme: "bootstrap-5"   //design eka set kirima
    });
    // enabled tooltip
    $('[data-bs-toggle="tooltip"]').tooltip();

    // fillDataIntoTableThree in tablecommon.js
    // when table load, stopping button dispaly 
    buttonModify.style.display = "none";

    refreshPurchaseOrderTable();
    refreshPurchaseOrderForm();



});

// refresh form
const refreshPurchaseOrderForm = () => {

    //1 create global object
    // reason ==  2 define properties in created object (in validation)
    //  3 if value is valid and create property and value set to property within object (in validation)

    //purchaseorder - main object
    purchaseorder = new Object();
    //main object ekata list ekak add karala thamai inner for eke dewal add kare. emanisa list ekak enna oni ema list eka daanawa purchaseOrder.java wala
    purchaseorder.purchaseOrderHasItemList = new Array();


    // should clean text element
    formpPurchaseOrder.reset();

    // remove js validation colour
    setDefualt([selectSupplier, dateDate, selectStatus, textTotalAmount]);
    selectItem.parentNode.children[2].children[0].children[0].style.border = "1px solid #ced4da";

    selectStatus.style.border = "3px dashed green";

    //set button visibility
    purchaseOrderButtonSubmit.style.visibility = "visible";
    purchaseOrderButtonEdit.style.visibility = "hidden";


    //taking data to purchaseOrderStatuses --  function is defined under commonFunction    
    const purchaseOrderStatuses = getServiceRequest('purchaseorderstatus/alldata');
    // reciving data from db to frontend

    fillDropDown(selectStatus, "Select Purchase Order Status", purchaseOrderStatuses, "name");
    selectStatus.value = JSON.stringify(purchaseOrderStatuses[0]); //o index eka automatically select wiima. //selected value eka ganne string walin. emanisa JSON.stringify kare. value is binded to object reason array list eken value eka gattha nisa
    purchaseorder.purchaseorderstatus_id = JSON.parse(selectStatus.value);

    //taking data to supplier --  function is defined under commonFunction    
    const suppliers = getServiceRequest('supplier/alldata');
    // reciving data from db to frontend

    fillDropDown(selectSupplier, "Select Supplier", suppliers, "name");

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

    //finaly value eka daane net amount ekata
    //textDiscountRate.value = parseFloat(0).toFixed(2);   //value eka decimal kirimata parseFloat() kare, discount rate eka initial zero
    //textNetAmount.style.border = "3px dashed green";  //color kirima
    //purchaseorder.discountrate = textDiscountRate.value


    //main form eken inner form eka refresh karayi. 
    refreshPurchaseOrderInnerForm();
     //set button visibility
   // purchaseOrderButtonSubmit.style.visibility = "hidden"; 
   // purchaseOrderButtonEdit.style.visibility = "visible";


}

//define function for check item exsistance ---- inner form eke thiyena item ekak item drop down eken nawatha select karanna bari wiya yuthui
const checkItemExt = () => {
    let selectedItem = JSON.parse(selectItem.value);
    //selectedItem eka inner table ekata use karana list eke availableda balima
    //main eke thiyena list ekata map kara inner object eka. remove kirimata pera exsisting index eka soya ganima. map wenawada balanna on orderitem eken illa gannawa item id eka eyage id eka. indexOf walin balanawa pass karana dataOb eketh innawa item_id.id lesa
    let extIndex = purchaseorder.purchaseOrderHasItemList.map(poitem => poitem.item_id.id).indexOf(selectedItem.id);
    //if index is exsited
    if (extIndex > -1) {
        window.alert("Selected Item already exisist...!");

        //call inner form
        refreshPurchaseOrderInnerForm();
    } else {  ////if index isn't exsited
        //item ekata adala price eka auto ganima
    }


}

//define function for filter items by selected supplier ---- supplier wisin supply karana items witharak item list ekata enna oni
const filterItemBySupplier = () => {
    //taking data to item --  function is defined under commonFunction    
    const items = getServiceRequest("/item/listwithsupply/" + JSON.parse(selectSupplier.value).id);
    // reciving data from db to frontend
    //json pass kare supplier drop down eakak nisa. dropdown eke selected value eka illagannwa eyin ena object eke primary key eka illagannawa.
    fillDropDownTwo(selectItem, "Select Item", items, "itemno", "itemfullname");

}

//supplier supply karana items witharak item drop down ekata enna oni. ethanin select karana item ekata adalawa price list no eka price list drop down ekata enna oni.
const filterPriceListBySupplierItem = () => {
    const pricelists = getServiceRequest("/pricelist/getpricelistbysupplieritem?supplierid=" + JSON.parse(selectSupplier.value).id + "&itemid=" + JSON.parse(selectItem.value).id);
    // reciving data from db to frontend
    //json pass kare supplier drop down eakak nisa. dropdown eke selected value eka illagannwa eyin ena object eke primary key eka illagannawa.
    fillDropDown(selectPriceList, "Select Price List no", pricelists, "pricelistno");

}


//define function for refresh inner form
const refreshPurchaseOrderInnerForm = () => {
    //create object
    purchaseorderHasItem = new Object();

    //inner form eka submit karama ema selected supplier ta adala items witharai thiyenna oni item dropdown eke.
    let items = [];
    if (selectSupplier.value != "") {
        //taking data to item --  function is defined under commonFunction    
        items = getServiceRequest("/item/listwithsupply/" + JSON.parse(selectSupplier.value).id);
        // reciving data from db to frontend
        //json pass kare supplier drop down eakak nisa. dropdown eke selected value eka illagannwa eyin ena object eke primary key eka illagannawa.

    } else {
        //taking data to item --  function is defined under commonFunction    
        items = getServiceRequest('/item/list');
        // reciving data from db to frontend



    }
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

    purchaseorderInnerButtonEdit.style.visibility = "hidden";
    purchaseorderInnerButtonSubmit.style.visibility = "visible";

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
    fillDataIntoInnerTableTwo(tablePurchaseorderInnerBody, purchaseorder.purchaseOrderHasItemList, columnList, editPurchaseOrderInnerFunction, deletePurchaseOrderInnerFunction, true); //these last two should define
    // buttonvisibility default value is true. if not need to visible I can add false before end of paranthase

    let totalAmount = 0.00;
    for (const orderitem of purchaseorder.purchaseOrderHasItemList) {
        totalAmount = parseFloat(totalAmount) + parseFloat(orderitem.lineprice);
    }
    if (totalAmount != 0.00) {
        textTotalAmount.value = totalAmount.toFixed(2);
        purchaseorder.totalamount = textTotalAmount.value;
        textTotalAmount.style.border = "3px dotted green";
    }
  //  generateNetAmount();

}

const getItem = (dataOb, index) => {
    return dataOb.item_id.itemfullname;
}

const buttonPurchaseorderInnerSubmit = () => {
    console.log(purchaseorderHasItem);
    // need to user confirmation
    let userConfirm = window.confirm("Are You Sure to add Following Item..?" +
        // add details of Purchase Order
        "\n Purchase Order Item : " + purchaseorderHasItem.item_id.itemfullname +   //get displayed property
        "\n Purchase Order Unit Price : " + purchaseorderHasItem.unitprice +
        "\n Purchase Order Quantity : " + purchaseorderHasItem.quantity +
        "\n Purchase Order Line Price : " + purchaseorderHasItem.lineprice
    );
    // whether check user confirm or not 
    if (userConfirm) {        //pass boolean
        window.alert("Item Added Successfully");
        //main eke thiyena list ekata push kara inner object eka
        //purchaseorder object eka purchaseOrderHasItemList ekata push karanawa purchaseorderHasItem inner object ekata
        purchaseorder.purchaseOrderHasItemList.push(purchaseorderHasItem);
        //call inner form
        refreshPurchaseOrderInnerForm();
    }

}

//define function for generateLinePrice
const generateLinePrice = () => {
    if (textQuantity.value > 0) {
        let quantity = textQuantity.value; //get value of the quantity
        let unitPrice = textUnitPrice.value; //get value of the unit price
        let linePrice = (parseFloat(unitPrice) * parseFloat(quantity));

        textLinePrice.value = parseFloat(linePrice).toFixed(2); // convert a value to a floating-point number and then format it to 2 decimal places.
        purchaseorderHasItem.lineprice = textLinePrice.value;  //binding value
        textLinePrice.style.border = "3px dotted green";
    } else {
        purchaseorderHasItem.quantity = null;
        purchaseorderHasItem.lineprice = null;

        textQuantity.style.border = "3px dotted red";
        textLinePrice.style.border = "1px solid #ced4da";
        textLinePrice.value = "";
    }

}

//define function for inner Edit
const buttonPurchaseorderInnerEdit = () => {
    console.log(purchaseorderHasItem);

    if (purchaseorderHasItem.quantity != oldPurchaseorderHasItem.quantity) {
        // need to user confirmation
        let userConfirm = window.confirm("Are You Sure to Update Following Changes ..?");
        // whether check user confirm or not 
        if (userConfirm) {   //pass boolean
            window.alert("Updated Successfully");
            //purchaseorderHasItem object eka assign karanawa purchaseorder.purchaseorderHasItemList eka innerFormIndex array ekata
            //editPurchaseOrderInnerFunction wala thiyena index eka assign karala thiyenawa, innerFormIndex ekata 
            purchaseorder.purchaseOrderHasItemList[innerFormIndex] = purchaseorderHasItem; //innerFormIndex meya liwwa   editPurchaseOrderInnerFunction = () =>{} yatathe
            //call inner form
            refreshPurchaseOrderInnerForm();
        } else {
            window.alert("Form hasn't any Changes.....!");
        }

    }
}


//define function for inner Edit for table
const editPurchaseOrderInnerFunction = (dataOb, index) => {

    innerFormIndex = index;   //meya assign kara buttonPurchaseorderInnerEdit = () =>{} yatathe

    purchaseorderHasItem = JSON.parse(JSON.stringify(dataOb));
    oldPurchaseorderHasItem = JSON.parse(JSON.stringify(dataOb));

    //taking data to item --  function is defined under commonFunction    
    items = getServiceRequest('/item/list'); // item/list list eken karanne awashya data witharak genwima
    // reciving data from db to frontend

    fillDropDownTwo(selectItem, "Select Item", items, "itemfullname", "itemfullname", purchaseorderHasItem.item_id.itemno);


    //inner form edit wimedi item eka unable kara yuthui
    selectItem.disabled = "disabled";
    //item eka dynamic value nisai clean kare naththe
    textUnitPrice.value = parseFloat(purchaseorderHasItem.unitprice);
    textQuantity.value = purchaseorderHasItem.quantity;
    textLinePrice.value = parseFloat(purchaseorderHasItem.lineprice);


    purchaseorderInnerButtonEdit.style.visibility = "visible";
    purchaseorderInnerButtonSubmit.style.visibility = "hidden";


}


const deletePurchaseOrderInnerFunction = (dataOb, index) => {
    console.log(purchaseorderHasItem);
    // need to user confirmation
    let userConfirm = window.confirm("Are You Sure to Remove Following Item..?" +
        // add details of Purchase Order
        "\n Purchase Order Item : " + dataOb.item_id.itemfullname +   //get displayed property
        "\n Purchase Order Unit Price : " + dataOb.unitprice +
        "\n Purchase Order Quantity : " + dataOb.quantity +
        "\n Purchase Order Line Price : " + dataOb.lineprice
    );
    // whether check user confirm or not 
    if (userConfirm) {        //pass boolean
        window.alert("Item Remove Successfully");
        //main eke thiyena list ekata map kara inner object eka. remove kirimata pera exsisting index eka soya ganima. map wenawada balanna on orderitem eken illa gannawa item id eka eyage id eka. indexOf walin balanawa pass karana dataOb eketh innawa item_id.id lesa
        let extIndex = purchaseorder.purchaseOrderHasItemList.map(orderitem => orderitem.item_id.id).indexOf(dataOb.item_id.id);
        //if notequal extIndex -1
        if (extIndex != -1) {
            //me list eken remove karanawa exsisting index eke sita 1 k
            purchaseorder.purchaseOrderHasItemList.splice(extIndex, 1);

        }
        //call inner form

        refreshPurchaseOrderInnerForm();
    }
}

// refresh table area
// create a function dueto refresh table area submit,update,delete 

const refreshPurchaseOrderTable = () => {

    //taking data to purchaseorder --  function is defined under commonFunction     
    let purchaseorders = getServiceRequest('/purchaseorder/alldata');
    // reciving data from db to frontend


    // data types
    // string  = string / date / number
    // function = object / array / boolean
    // decimal = price

    let columnList = [
        { columnName: "purchaseorderno", dataType: "string" },
        { columnName: getsupplier, dataType: "function" },
        { columnName: "totalamount", dataType: "decimal" },
        { columnName: getpurchaseorderstatus, dataType: "function" } // function name use for columnName. purchase status is object. so dataType is function


    ];

    // call fillDataIntoTable function(tableBodyId ,dataList ,editFunction, deleteFunction, viewFunction)
    //  ok this both fillDataIntoTableOne & fillDataIntoTableTwo
    fillDataIntoTableThree(tablePurchaseOrderBody, purchaseorders, columnList, purchaseOrderEdit, purchaseOrderDelete, purchaseOrderView); //these last three should define
    // buttonvisibility default value is true. if not need to visible I can add false before end of paranthase


    // fillDataIntoTableThree(tableSupplierBody, pricelists, columnList,true);

    // this option use after fill data into table
    //identify table in jQuery and call function of DataTable 
    $('#tablePurchaseOrder').DataTable();
}

const getsupplier = (dataOb) => {
    return dataOb.supplier_id.name;
}


const getpurchaseorderstatus = (dataOb) => {

    //if value is equale to Pending
    if (dataOb.purchaseorderstatus_id.name == "Pending") {
        //if value is equale to Pending it should background color is green and p-2   
        return "<p class ='p-2 bg-success fw-bold text-center'>" + dataOb.purchaseorderstatus_id.name;
    }
    //if value is equale to Received 
    if (dataOb.purchaseorderstatus_id.name == "Received") {
        //if value is equale to Received it should background color is green and p-2   
        return "<p class ='p-2 bg-success fw-bold text-center'>" + dataOb.purchaseorderstatus_id.name;
    }
    //if value is equale to Completed
    if (dataOb.purchaseorderstatus_id.name == "Completed") {
        //if value is equale to Completed it should background color is red and p-2   
        return "<p class ='p-2 bg-danger fw-bold text-center'>" + dataOb.purchaseorderstatus_id.name;
    }
}

const getitem = (dataOb) => {
    return dataOb.item_id.itemfullname;
}

// define function
// call columnName and pass to it dataOb
const getPurchaseOrderItemList = (dataOb) => {
    return dataOb.item_id.itemfullname;
}



// define function for edit purchaseorder record
//  dataOb = represent this all value of relevent row
// index = identify which row is edited


//edit = form
// function define for purchaseorder refill
const purchaseOrderEdit = (dataOb, index) => {
    console.log(purchaseorder);

    //set button visibility
    purchaseOrderButtonSubmit.style.visibility = "hidden";
    purchaseOrderButtonEdit.style.visibility = "visible";


    selectSupplier.value = JSON.stringify(dataOb.supplier_id);
    selectSupplier.disabled = "disabled";         //supplier refill kirimata ida nodunne supplier change karoth eyin filter wena hama attribute ekakma change wena nisa. refill eke disable karoth refresh eke unable kara yuthui
    //direct set for text element
    filterItemBySupplier(); //supplierwa select karama e supplier supplier karana items pamanak item dropdown ekata refill wima 
    dateDate.value = dataOb.requiredate;
    // this is dynamic. so values have as object dueto  
    selectPriceList.value = JSON.stringify(dataOb.pricelist_id);
    selectStatus.value = JSON.stringify(dataOb.purchaseorderstatus_id);
    textTotalAmount.value = dataOb.totalamount;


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
    purchaseorder = JSON.parse(JSON.stringify(dataOb));
    oldPurchaseorder = JSON.parse(JSON.stringify(dataOb));


    //  when edit button click in table after open collapse
    //  define element
    $("#purchaseorderFormCollapse").collapse("show");

    refreshPurchaseOrderInnerForm();

}

// define function for delete purchaseorder record
//  dataOb = represent this all value of relevent row
// index = identify which row is deleted
const purchaseOrderDelete = (dataOb, index) => {       //pass dataOb and index from deleteFunction()
    console.log("Delete", dataOb, index);

    // errors not exisist
    // need to user confirmation
    let userConfirm = window.confirm("Are You Sure to delete Following Purchase Order..?" +
        // add details of purchaseorder
        "\n Purchase Order Supplier : " + dataOb.supplier_id.name +
        "\n Purchase Order Required Date : " + dataOb.requiredate +      //direect pass dataOb.
        "\n Purchase Order Status : " + dataOb.purchaseorderstatus_id.name +        //get displayed property
        "\n Purchase Order Total Amount : " + dataOb.totalamount +
        "\n Purchase Order Note : " + dataOb.note


    );

    // whether check user confirm or not 
    if (userConfirm) {        //pass boolean
        // if user confirm == call post service for pass data object to backend
        //getHTTPServiceRequest() is defined in commonFunction
        let deleteResponse = getHTTPServiceRequest("/purchaseorder/delete", "DELETE", dataOb); //url,method,data object   -- dataOb awe udin pass karala thiyenne dataOb nisa 
        // if data object passed to backend
        if (deleteResponse == "OK") {

            window.alert("Delete Successfully");
            // object save database
            //  only refresh table
            refreshPurchaseOrderTable();
            //  only refresh form
            refreshPurchaseOrderForm();
            //  when submit button click in form after close collapse
            $("#purchaseOrderFormCollapse").collapse("hide");

        } else {
            // if data object not pass to backend it hasn't problem
            window.alert("Failed to Submit \n" + deleteResponse);
        }

    }


}

// define function for view/print purchaseorder record
//  dataOb = represent this all value of relevent row
// index = identify which row is viewed
const purchaseOrderView = (dataOb, index) => {
    console.log("View", dataOb, index);


    // option 2

    tdpurchaseOrderNo.innerText = dataOb.purchaseorderno;
    tdpurchaseOrderSupplier.innerText = dataOb.supplier_id.name;
    tdpurchaseOrderRequiredDate.innerText = dataOb.requiredate;
    tdpurchaseOrderStatus.innerText = dataOb.purchaseorderstatus_id.name;
    tdpurchaseOrderTotalAmount.innerText = dataOb.totalamount;
    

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
    fillDataIntoInnerTableTwo(tablePrintPurchaseorderInnerBody, dataOb.purchaseOrderHasItemList, columnList, editPurchaseOrderInnerFunction, deletePurchaseOrderInnerFunction, false); //these last two should define
    // buttonvisibility default value is true. if not need to visible I can add false before end of paranthase


    // open model
    $("#purchaseOrderModalView").modal("show");


}

// define print function in modal
const buttonPrintRow = () => {

    // open a new tab from exisisting place
    let newWindow = window.open();
    //  change name in browser using js 
    let printView = "<head><title>Purchase Order Management</title><link rel='stylesheet' href='bootstrap-5.2.3-dist/css/bootstrap.min.css'></head>" + "<body>" + purchaseOrderTableView.outerHTML + "</body>";
    newWindow.document.write(printView);

    // display print table 1500ms of time
    setInterval(() => {          //arrow function
        //   after 1500ms
        //   stop
        newWindow.stop();
        // print
        newWindow.print();
        // close  == when click cancel button auto redirect purchaseorder table
        newWindow.close();

    }, 1500)


}

// function define
const checkFormError = () => {
    // need to check all required properties
    let errors = "";
    if (purchaseorder.requiredate == null) {    //purchaseorder requiredate null nam, exisiting errors thiyenawanam concate karanawa string new line ekak daala errors kiyana variable ekata assigin karanawa
        errors = errors + "Please Enter Required Date ...! \n";
    }
    // status is object dueto set direct property 
    if (purchaseorder.purchaseorderstatus_id.name == null) {
        errors = errors + "Please Select Status ...! \n";
    }
    if (purchaseorder.totalamount == null) {
        errors = errors + "Please Enter Total Amount ...! \n";
    }
    if (purchaseorder.purchaseOrderHasItemList.length == 0) {
        errors = errors + "Please Select Purchase Order Item...! \n";
    }


    return errors; //errors thiyenawanam errors return karanawa. errors nathnam string return karanawa   286  let errors = "";
}

// purchaseorder form submit event function
const buttonPurchaseOrderSubmit = () => {
    console.log(purchaseorder); //purchaseorder is object in frontend  

    // check form error for required element
    //  return error here
    let errors = checkFormError();
    if (errors == "") {
        // errors not exisist
        // need to user confirmation
        let userConfirm = window.confirm("Are You Sure to add Following Purchase Order..?" +
            // add details of purchaseorder
            "\n Purchase Order Required Date : " + purchaseorder.requiredate +
            "\n Purchase Order Status : " + purchaseorder.purchaseorderstatus_id.name +  //get displayed property       
            "\n Purchase Order Total Amount : " + purchaseorder.totalamount

        );

        // whether check user confirm or not 
        if (userConfirm) {        //pass boolean
            // if user confirm == call post service for pass data object to backend      
            //getHTTPServiceRequest() is defined in commonFunction                           
            let postResponse = getHTTPServiceRequest("/purchaseorder/insert", "POST", purchaseorder); //url,method,data object
            // if data object passed to backend
            if (postResponse == "OK") {
                window.alert("Save Successfully");
                // object save database
                //  only refresh table
                refreshPurchaseOrderTable();
                //  only refresh form
                refreshPurchaseOrderForm();
                //  when submit button click in form after close collapse
                $("#purchaseOrderFormCollapse").collapse("hide");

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

    // check present purchaseorder and oldPurchaseorder
    if (purchaseorder != null && oldPurchaseorder != null) {
        // there are two elements have to check updates (comparisson of old and new)
        if (purchaseorder.requiredate != oldPurchaseorder.requiredate) {
            updates = updates + "Required Date is changed..! " + oldPurchaseorder.requiredate + " into " + purchaseorder.requiredate + "\n";
        }
        if (purchaseorder.purchaseorderstatus_id.name != oldPurchaseorder.purchaseorderstatus_id.name) {
            updates = updates + "Status is changed..! " + oldPurchaseorder.purchaseorderstatus_id.name + " into " + purchaseorder.purchaseorderstatus_id.name + "\n";
        }
        if (purchaseorder.lastprice != oldPurchaseorder.lastprice) {
            updates = updates + "Total Amount is changed..! " + oldPriceList.lastprice + " into " + oldPurchaseOrder.lastprice + "\n";
        }
        // if (purchaseorder.note != oldPurchaseorder.note) {
        //     updates = updates + "Note is changed..! " + oldPurchaseorder.note + " into " + purchaseorder.note + "\n";
        // }


        //inner form ekaka update message ekak genawa ganima

        //length 2ka compare kirima - length 2ka wenas list 2ke
        if (purchaseorder.purchaseOrderHasItemList.length != oldPurchaseorder.purchaseOrderHasItemList.length) { //length asamananam update wela. emanisa check karanna awashya naha
            updates = updates + "Purchase Order Item is changed..! ";
        } else {  //length eka samananam, item witharak change wela anith siyalla samenam
            //list eke deyak update unoth
            //object dekak athule thiyena list 2kak compare karala update message eka ganna thiyenne
            let equaleCount = 0; //create variable as equaleCount and 0 value assign for this variable
            for (const oldpoitem of oldPurchaseorder.purchaseOrderHasItemList) { //oldPurchaseorder object eke thiyenawa list eka. poitem yanu list eken eka object ekak
                for (const newpoitem of purchaseorder.purchaseOrderHasItemList) {  //purchaseorder object eke thiyenawa list eka. oldpoitem yanu list eken eka object ekak
                    //update ekak unoth aluth list ekata update eka enne
                    if (oldpoitem.item_id == newpoitem.item_id.id) {  //oldpoitem wala item object eke thiyena id eka samanayi newpoitem wala item object ekata
                        equaleCount = equaleCount + 1;
                    }
                }
            }


            //quantitya wenas welanam,
            if (equaleCount != purchaseorder.purchaseOrderHasItemList.length) {  //equaleCount eka asamanayinam new list eke length ekata, then item change wela
                updates = updates + "Purchase Order Item is changed..! ";
            } else {
                for (const oldpoitem of oldPurchaseorder.purchaseOrderHasItemList) { //oldPurchaseorder object eke thiyenawa list eka. poitem yanu list eken eka object ekak
                    for (const newpoitem of purchaseorder.purchaseOrderHasItemList) {  //purchaseorder object eke thiyenawa list eka. oldpoitem yanu list eken eka object ekak
                        //update ekak unoth aluth list ekata update eka enne
                        if (oldpoitem.item_id == newpoitem.item_id.id && oldpoitem.quantity != newpoitem.quantity) {  //oldpoitem wala item object eke thiyena id eka samanayi newpoitem wala item object ekata and quantity asamanayi list 2ke
                            updates = updates + "Purchase Order Item Quantity is changed..! "; //quantitya update wela
                            break;
                        }
                    }
                }

            }



        }
    }
    return updates;
}





// supplier form update event function
const buttonPurchaseOrderEdit = () => {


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
                let putResponse = getHTTPServiceRequest("/purchaseorder/update", "PUT", purchaseorder); //url,method,data object;
                // if data object passed to backend
                if (putResponse == "OK") {
                    window.alert("Update Successfully......!")
                    refreshPurchaseOrderForm();
                    //  when submit button click in form after close collapse
                    $("#purchaseOrderFormCollapse").collapse("hide");

                    refreshPurchaseOrderTable();
                }
            } else {
                window.alert("Failed to Update......!" + putResponse);
            }
        }
    } else {
        window.alert("Form has following error \n" + errors);
    }
}


// we create Object. it is purchaseorder so assign dataOb to purchaseorder  (end of purchaseOrderEdit)


//total amount eken discount rate eka calculate wela net amount eka generate kirima
  //const generateNetAmount = ()=>{
     //let discountValue = textDiscountRate.value;
    // let totalAmount = textTotalAmount.value;
     //let netAmount = 0;   //start discount rate eka zero

   // netAmount = parseFloat(totalAmount)*parseFloat(discountValue)/100;  //100 n devide kare calculation eka wenna precentage ekak lesa nisa
   // netAmount =  parseFloat(totalAmount) - parseFloat(totalAmount)*parseFloat(discountValue)/100;  //discount ekak nam, total amount eken adu karanawa
   // netAmount =  parseFloat(totalAmount) + parseFloat(totalAmount)*parseFloat(discountValue)/100; //tax ekak nam, total amount eka akathu karanawa


     //finaly value eka daane net amount ekata
    //textNetAmount.value = parseFloat(netAmount).toFixed(2);   //value eka decimal kirimata parseFloat() kare
    //textNetAmount.style.border = "3px dashed green";  //color kirima
  //   purchaseorder.netamount = textNetAmount.value  //bind kirima. reason - data pass kirima backend ekata
   // purchaseorder.discountrate = textDiscountRate.value

    
//}


