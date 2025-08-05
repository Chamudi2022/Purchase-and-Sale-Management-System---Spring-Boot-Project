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

    refreshCustomerInvoiceTable();
    refreshCustomerInvoiceForm();



});

// refresh form
const refreshCustomerInvoiceForm = () => {

    //1 create global object
    // reason ==  2 define properties in created object (in validation)
    //  3 if value is valid and create property and value set to property within object (in validation)

    //customerinvoice - main object
    customerinvoice = new Object();
    //main object ekata list ekak add karala thamai inner for eke dewal add kare. emanisa list ekak enna oni ema list eka daanawa grn.java wala
    customerinvoice.customerinvoiceHasItemList = new Array();


    // should clean text element
    formCustomerInvoice.reset();

    // remove js validation colour
    setDefualt([selectCustomerOrder, selectItem, selectStatus, textTotalAmount]);

    selectStatus.style.border = "3px dashed green";

    //set button visibility
    customerinvoiceButtonSubmit.style.visibility = "visible";


    //taking data to customerinvoiceStatuses --  function is defined under commonFunction    
    const customerinvoiceStatuses = getServiceRequest('customerinvoicestatus/alldata');
    // reciving data from db to frontend

    fillDropDown(selectStatus, "Select Customer Invoice Status", customerinvoiceStatuses, "name");
    selectStatus.value = JSON.stringify(customerinvoiceStatuses[1]); //o index eka automatically select wiima. //selected value eka ganne string walin. emanisa JSON.stringify kare. value is binded to object reason array list eken value eka gattha nisa
    customerinvoice.customerinvoicestatus_id = JSON.parse(selectStatus.value);

    //taking data to customerorder --  function is defined under commonFunction    
    const customerorders = [];
    // reciving data from db to frontend

    fillDropDown(selectCustomerOrder, "Select customer Order", customerorders, "customerorderno");

    //taking data to customer --  function is defined under commonFunction    
    const customers = getServiceRequest('customer/getCustomerByCustomerOrderStatus');
    // reciving data from db to frontend

    fillDropDown(selectCustomer, "Select customer", customers, "name");

    textDiscountAmount.value = parseFloat(0).toFixed(2);   //value eka decimal kirimata parseFloat() kare, discount rate eka initial zero
    textDiscountAmount.style.border = "3px dashed green";  //color kirima
    customerinvoice.discountamount = textDiscountAmount.value


    //main form eken inner form eka refresh karayi. 
    refreshCustomerInvoiceInnerForm();
}

//define function for check item exsistance ---- inner form eke thiyena item ekak item drop down eken nawatha select karanna bari wiya yuthui
const checkItemExt = () => {
    let selectedItem = JSON.parse(selectItem.value);
    //selectedItem eka inner table ekata use karana list eke availableda balima
    //main eke thiyena list ekata map kara inner object eka. remove kirimata pera exsisting index eka soya ganima. map wenawada balanna on orderitem eken illa gannawa item id eka eyage id eka. indexOf walin balanawa pass karana dataOb eketh innawa item_id.id lesa
    let extIndex = customerinvoice.customerinvoiceHasItemList.map(poitem => poitem.item_id.id).indexOf(selectedItem.id);
    //if index is exsited
    if (extIndex > -1) {
        window.alert("Selected Item already exisist...!");

        //call inner form
        refreshCustomerInvoiceForm();
    } else {  //if index isn't exsited
        //item ekata adala price eka auto ganima
    }


}




//define function for refresh inner form
const refreshCustomerInvoiceInnerForm = () => {
    //create object
    customerinvoiceHasItem = new Object();

    //inner form edit wimedi item eka unable kara yuthui
    selectItem.disabled = "";

    //taking data to item --  function is defined under commonFunction    
    const items = getServiceRequest('/item/alldata');
    // reciving data from db to frontend

    fillDropDownTwo(selectItem, "Select Item", items, "itemno", "itemfullname");


    //item eka dynamic value nisai clean kare naththe
    textSalesPrice.value = "";
    textSalesPrice.disabled = "disabled";
    textQuantity.value = "";
    textLinePrice.value = "";
    textLinePrice.disabled = "disabled";
    // remove js validation colour for main form
    setDefualt([selectItem, textSalesPrice, textQuantity, textLinePrice]);

    customerinvoiceInnerButtonEdit.style.visibility = "hidden";
    customerinvoiceInnerButtonSubmit.style.visibility = "visible";

    //refresh inner table


    // data types
    // string  = string / date / number
    // function = object / array / boolean
    //decimal = price
    let columnList = [
        { columnName: getItem, dataType: "function" },  // function name use for columnName. item is object. so dataType is function
        { columnName: "salesprice", dataType: "decimal" },
        { columnName: "quantity", dataType: "decimal" },
        { columnName: "lineprice", dataType: "decimal" }

    ];


    // call fillDataIntoInnerTable function(tableBodyId ,dataList,columnList,editFunction, deleteFunction)
    //  ok this both fillDataIntoTableOne & fillDataIntoTableTwo
    fillDataIntoInnerTableTwo(tableCustomerInvoiceInnerBody, customerinvoice.customerinvoiceHasItemList, columnList, editCustomerInvoiceInnerFunction, deleteCustomerInvoiceInnerFunction, true); //these last two should define
    // buttonvisibility default value is true. if not need to visible I can add false before end of paranthase

    let totalAmount = 0.00;
    for (const orderitem of customerinvoice.customerinvoiceHasItemList) {
        totalAmount = parseFloat(totalAmount) + parseFloat(orderitem.lineprice);
    }

    textTotalAmount.value = totalAmount.toFixed(2);
    customerinvoice.totalprice = textTotalAmount.value;
    textTotalAmount.style.border = "3px dashed green";

    generateNetAmount();

}

const getItem = (dataOb, index) => {
    return dataOb.item_id.itemfullname;
}

const buttonCustomerInvoiceInnerSubmit = () => {
    console.log(customerinvoiceHasItem);
    // need to user confirmation
    let userConfirm = window.confirm("Are You Sure to add Following Item..?" +
        // add details of Customer Invoice
        "\n Grn Item : " + customerinvoiceHasItem.item_id.itemfullname +   //get displayed property
        "\n Grn Sale Price : " + customerinvoiceHasItem.salesprice +
        "\n Grn Quantity : " + customerinvoiceHasItem.quantity +
        "\n Grn Line Price : " + customerinvoiceHasItem.lineprice
    );
    // whether check user confirm or not 
    if (userConfirm) {        //pass boolean
        window.alert("Item Added Successfully");
        //main eke thiyena list ekata push kara inner object eka
        //customerinvoice object eka customerinvoiceHasItemList ekata push karanawa customerinvoiceHasItem inner object ekata
        customerinvoice.customerinvoiceHasItemList.push(customerinvoiceHasItem);
        //call inner form
        refreshCustomerInvoiceInnerForm();
    }

}

//define function for generateLinePrice
const generateLinePrice = () => {
    if (textQuantity.value > 0) {
        let quantity = textQuantity.value; //get value of the quantity
        let salesprice = textSalesPrice.value; //get value of the unit price    
        let linePrice = (parseFloat(salesprice) * parseFloat(quantity));

        textLinePrice.value = parseFloat(linePrice).toFixed(2); // convert a value to a floating-point number and then format it to 2 decimal places.
        customerinvoiceHasItem.lineprice = textLinePrice.value;  //binding value
        textLinePrice.style.border = "3px dashed green";
    } else {
        customerinvoiceHasItem.quantity = null;
        customerinvoiceHasItem.lineprice = null;

        textQuantity.style.border = "3px dashed red";
        textLinePrice.style.border = "1px solid #ced4da";
        textLinePrice.value = "";
    }

}


//define function for inner Edit
const buttonCustomerInvoiceInnerEdit = () => {
    console.log(customerinvoiceHasItem);

    if (customerinvoiceHasItem.quantity != oldCustomerinvoiceHasItem.quantity) {
        // need to user confirmation
        let userConfirm = window.confirm("Are You Sure to Update Following Changes ..?");
        // whether check user confirm or not 
        if (userConfirm) {   //pass boolean
            window.alert("Updated Successfully");
            //customerinvoiceHasItem object eka assign karanawa customerinvoice.customerinvoiceHasItemList eka innerFormIndex array ekata
            //editCustomerInvoiceInnerFunction wala thiyena index eka assign karala thiyenawa, innerFormIndex ekata 
            customerinvoice.customerinvoiceHasItemList[innerFormIndex] = customerinvoiceHasItem; //innerFormIndex meya liwwa editCustomerInvoiceInnerFunction = () =>{} yatathe
            //call inner form
            refreshCustomerInvoiceInnerForm();
        } else {
            window.alert("Form hasn't any Changes.....!");
        }

    }
}


//define function for inner Edit for table
const editCustomerInvoiceInnerFunction = (dataOb, index) => {

    innerFormIndex = index;     //meya assign kara buttonCustomerInvoiceInnerEdit = () => {} yatathe

    customerinvoiceHasItem = JSON.parse(JSON.stringify(dataOb));
    oldCustomerinvoiceHasItem = JSON.parse(JSON.stringify(dataOb));

    //taking data to item --  function is defined under commonFunction    
    items = getServiceRequest('/item/list'); // item/list list eken karanne awashya data witharak genwima
    // reciving data from db to frontend

    fillDropDownTwo(selectItem, "Select Item", items, "itemno", "itemfullname", customerinvoiceHasItem.item_id.itemno);


    //inner form edit wimedi item eka unable kara yuthui
    selectItem.disabled = "disabled";
    //item eka dynamic value nisai clean kare naththe
    textSalesPrice.value = parseFloat(customerinvoiceHasItem.salesprice);
    textQuantity.value = customerinvoiceHasItem.quantity;
    textLinePrice.value = parseFloat(customerinvoiceHasItem.lineprice);


    customerinvoiceInnerButtonEdit.style.visibility = "visible";
    customerinvoiceInnerButtonSubmit.style.visibility = "hidden";


}


const deleteCustomerInvoiceInnerFunction = (dataOb, index) => {
    console.log(customerinvoiceHasItem);
    // need to user confirmation
    let userConfirm = window.confirm("Are You Sure to Remove Following Item..?" +
        // add details of Customer Invoice
        "\n Customer Invoice Item : " + dataOb.item_id.itemfullname +   //get displayed property
        "\n Customer Invoice Sales Price : " + dataOb.salesprice +
        "\n Customer Invoice Quantity : " + dataOb.quantity +
        "\n Customer Invoice Line Price : " + dataOb.lineprice
    );
    // whether check user confirm or not 
    if (userConfirm) {        //pass boolean
        window.alert("Item Remove Successfully");
        //main eke thiyena list ekata map kara inner object eka. remove kirimata pera exsisting index eka soya ganima. map wenawada balanna on orderitem eken illa gannawa item id eka eyage id eka. indexOf walin balanawa pass karana dataOb eketh innawa item_id.id lesa
        let extIndex = customerinvoice.customerinvoiceHasItemList.map(orderitem => orderitem.item_id.id).indexOf(dataOb.item_id.id);
        //if notequal extIndex -1
        if (extIndex != -1) {
            //me list eken remove karanawa exsisting index eke sita 1 k
            customerinvoice.customerinvoiceHasItemList.splice(extIndex, 1);

        }
        //call inner form

        refreshCustomerInvoiceInnerForm();
    }
}

// refresh table area
// create a function dueto refresh table area submit,update,delete 

const refreshCustomerInvoiceTable = () => {

    //taking data to customerinvoice --  function is defined under commonFunction     
    let customerinvoices = getServiceRequest('/customerinvoice/alldata');
    // reciving data from db to frontend


    // data types
    // string  = string / date / number
    // function = object / array / boolean
    // decimal = price

    let columnList = [
        { columnName: getcustomerorder, dataType: "function" },
        { columnName: "totalprice", dataType: "decimal" },
        { columnName: getcustomerinvoicestatus, dataType: "function" } // function name use for columnName. customerinvoice status is object. so dataType is function


    ];

    // call fillDataIntoTable function(tableBodyId ,dataList ,editFunction, deleteFunction, viewFunction)
    //  ok this both fillDataIntoTableOne & fillDataIntoTableTwo
    fillDataIntoTableThree(tableCustomerInvoiceBody, customerinvoices, columnList, customerinvoiceView); //these last one should define
    // buttonvisibility default value is true. if not need to visible I can add false before end of paranthase


    // fillDataIntoTableThree(tableSupplierBody, pricelists, columnList,true);

    // this option use after fill data into table
    //identify table in jQuery and call function of DataTable 
    $('#tableCustomerinvoice').DataTable();
}

const getcustomerorder = (dataOb) => {
    return dataOb.customerorder_id.name;
}


const getcustomerinvoicestatus = (dataOb) => {

    //if value is equale to Received 
    if (dataOb.customerinvoicestatus_id.name == "Received") {
        //if value is equale to Received it should background color is green and p-2   
        return "<p class ='p-2 bg-success fw-bold text-center'>" + dataOb.customerinvoicestatus_id.name;
    }
    //if value is equale to Not Received
    if (dataOb.customerinvoicestatus_id.name == "Not Received") {
        //if value is equale to Not Received it should background color is green and p-2   
        return "<p class ='p-2 bg-danger fw-bold text-center'>" + dataOb.customerinvoicestatus_id.name;
    }

}


// define function
// call columnName and pass to it dataOb
const getCustomerinvoiceItemList = (dataOb) => {
    return dataOb.item_id.itemfullname;
}


// define function for view/print customerinvoice record
//  dataOb = represent this all value of relevent row
// index = identify which row is viewed
const customerinvoiceView = (dataOb, index) => {
    console.log("View", dataOb, index);


    // option 2

    tdCustomerInvoiceNo.innerText = dataOb.customerinvoiceno;
    tdCustomerInvoiceCustomerOrder.innerText = dataOb.customerorder_id.name;
    tdCustomerInvoiceNetAmount.innerText = dataOb.netamount.name;
    tdCustomerInvoiceStatus.innerText = dataOb.customerinvoicestatus_id.name;
    tdCustomerInvoiceTotalAmount.innerText = dataOb.totalamount;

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
    // fillDataIntoInnerTableTwo(tableCustomerorderInnerBody, dataOb.customerOrderHasItemList, columnList, false); //these last two should define
    // buttonvisibility default value is true. if not need to visible I can add false before end of paranthase



    // call fillDataIntoInnerTable function(tableBodyId ,dataList,columnList,editFunction, deleteFunction,viewFunction)
    //  ok this both fillDataIntoTableOne & fillDataIntoTableTwo   
    fillDataIntoInnerTableTwo(tablePrintCustomerInvoiceInnerBody, dataOb.customerinvoiceHasItemList, columnList, editCustomerInvoiceInnerFunction, deleteCustomerInvoiceInnerFunction, false); //these last two should define
    // buttonvisibility default value is true. if not need to visible I can add false before end of paranthase

    // open model
    $("#customerinvoiceModalView").modal("show");


}

// define print function in modal
const buttonPrintRow = () => {

    // open a new tab from exisisting place
    let newWindow = window.open();
    //  change name in browser using js 
    let printView = "<head><title>Customer Invoice Management</title><link rel='stylesheet' href='bootstrap-5.2.3-dist/css/bootstrap.min.css'></head>" + "<body>" + customerinvoiceTableView.outerHTML + "</body>";
    newWindow.document.write(printView);

    // display print table 1500ms of time
    setInterval(() => {          //arrow function
        //   after 1500ms
        //   stop
        newWindow.stop();
        // print
        newWindow.print();
        // close  == when click cancel button auto redirect customerinvoice table
        newWindow.close();

    }, 1500)


}

// function define
const checkFormError = () => {
    // need to check all required properties
    let errors = "";
    if (customerinvoice.customerorder_id == null) {    //grn customerorder_id null nam, exisiting errors thiyenawanam concate karanawa string new line ekak daala errors kiyana variable ekata assigin karanawa
        errors = errors + "Please Select Customer Order ...! \n";
    }
    // status is object dueto set direct property 
    if (customerinvoice.customerinvoicestatus_id == null) {
        errors = errors + "Please Select Status ...! \n";
    }
    if (customerinvoice.totalprice == null) {
        errors = errors + "Please Enter Total Amount ...! \n";
    }
    if (customerinvoice.customerinvoiceHasItemList.length == 0) {
        errors = errors + "Please Select Customer Invoice Item...! \n";
    }


    return errors; //errors thiyenawanam errors return karanawa. errors nathnam string return karanawa   286  let errors = "";
}

// customer invoice form submit event function
const buttonCustomerInvoiceSubmit = () => {
    console.log(customerinvoice); //customerinvoice is object in frontend  

    // check form error for required element
    //  return error here
    let errors = checkFormError();
    if (errors == "") {
        // errors not exisist
        // need to user confirmation
        let userConfirm = window.confirm("Are You Sure to add Following Customer Invoice..?" +
            // add details of customerinvoice
            "\n Customer Invoice Customer Order : " + customerinvoice.customerorder_id.name +
            "\n Customer Invoice Status : " + customerinvoice.customerinvoicestatus_id.name +  //get displayed property       
            "\n Customer Invoice Total Amount : " + customerinvoice.totalprice

        );

        // whether check user confirm or not 
        if (userConfirm) {        //pass boolean
            // if user confirm == call post service for pass data object to backend     
            //getHTTPServiceRequest() is defined in commonFunction
            let postResponse = getHTTPServiceRequest("/customerinvoice/insert", "POST", customerinvoice); //url,method,data object
            // if data object passed to backend
            if (postResponse == "OK") {
                window.alert("Save Successfully");
                // object save database
                //  only refresh table
                refreshCustomerInvoiceTable();
                //  only refresh form
                refreshCustomerInvoiceForm();
                //  when submit button click in form after close collapse
                $("#customerinvoiceFormCollapse").collapse("hide");

            } else {
                // if data object not pass to backend it hasn't problem
                window.alert("Failed to Submit \n" + postResponse);
            }

        }

    } else {
        window.alert("Form has following error \n" + errors);

    }


}

//define function for filter -- customer invoice module eke customerwa select karama e customerge customer order eke status eka created wena orders customer order dropdown ekata enna oni.
const filterCustomerOrderByCustomer = () => {
    //taking data to customer invoice --  function is defined under commonFunction    
    const customerinvoices = getServiceRequest("/customerorder/getCustomerOrderBycustomerCustomerStatus?customer_id=" + JSON.parse(selectCustomer.value).id);
    // reciving data from db to frontend
    //json pass kare customer drop down eakak nisa. dropdown eke selected value eka illagannwa eyin ena object eke primary key eka illagannawa.
    fillDropDown(selectCustomerOrder, "Select Customer Order", customerinvoices, "customerorderno",);

}

//total amount eken discount rate eka calculate wela net amount eka generate kirima
const generateNetAmount = () => {
    let discountValue = textDiscountAmount.value;
    let totalAmount = textTotalAmount.value;
    let netAmount = 0;   //start discount rate eka zero

    // netAmount = parseFloat(totalAmount)*parseFloat(discountValue)/100;  //100 n devide kare calculation eka wenna precentage ekak lesa nisa
    netAmount = parseFloat(totalAmount) - parseFloat(totalAmount) * parseFloat(discountValue) / 100;  //discount ekak nam, total amount eken adu karanawa
    // netAmount =  parseFloat(totalAmount) + parseFloat(totalAmount)*parseFloat(discountValue)/100; //tax ekak nam, total amount eka akathu karanawa


    //finaly value eka daane net amount ekata
    textNetAmount.value = parseFloat(netAmount).toFixed(2);   //value eka decimal kirimata parseFloat() kare
    textNetAmount.style.border = "3px dashed green";  //color kirima
    customerinvoice.netamount = textNetAmount.value  //bind kirima. reason - data pass kirima backend ekata
    customerinvoice.discountamount = textDiscountAmount.value


}

// const filterItemByCustomerOrder = () => {
// //path variable - param name danne naha mehidi, path eka separate wenne /
// let customerorders = getServiceRequest('/item/getItemListByCustomerOrder/' + JSON.parse(selectCustomerOrder.value).id); // aniwaryen json pass karanna oni dynamic drop down nisa. drop down static nam just value use karanna puluwan
// // reciving data from db to frontend
// //json pass kare item drop down eakak nisa. dropdown eke selected value eka illagannwa eyin ena object eke primary key eka illagannawa.
// fillDropDown(selectItem, "Select Item", customerorders, "itemfullname");
// }


const filterItemByCustomerOrder = () => {
    let purchaseorders = getServiceRequest('/purchaseorder/getItemWithPurchaseOrder?customerorderid=' + JSON.parse(selectCustomerOrder.value).id) // aniwaryen json pass karanna oni dynamic drop down nisa. drop down static nam just value use karanna 
   // fillDropDown(selectPriceRequest, "Select Supplier", pricerequests, "pricerequestno");
}