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

    refreshGrnTable();
    refreshGrnForm();



});

// refresh form
const refreshGrnForm = () => {

    //1 create global object
    // reason ==  2 define properties in created object (in validation)
    //  3 if value is valid and create property and value set to property within object (in validation)

    //grn - main object
    grn = new Object();
    //main object ekata list ekak add karala thamai inner for eke dewal add kare. emanisa list ekak enna oni ema list eka daanawa grn.java wala
    grn.grnHasItemList = new Array();


    // should clean text element
    formGrn.reset();

    // remove js validation colour
    setDefualt([selectSupplier, selectItem, selectStatus, textTotalAmount]);

    selectStatus.style.border = "3px dashed green";

    //set button visibility
    grnButtonSubmit.style.visibility = "visible";
    

    //taking data to grnStatuses --  function is defined under commonFunction    
    const grnStatuses = getServiceRequest('grnstatus/alldata');
    // reciving data from db to frontend

    fillDropDown(selectStatus, "Select Grn Status", grnStatuses, "name");
    selectStatus.value = JSON.stringify(grnStatuses[0]); //o index eka automatically select wiima. //selected value eka ganne string walin. emanisa JSON.stringify kare. value is binded to object reason array list eken value eka gattha nisa
    grn.grnstatus_id = JSON.parse(selectStatus.value);

    //taking data to supplier --  function is defined under commonFunction    
    const suppliers = getServiceRequest('supplier/alldata');
    // reciving data from db to frontend

    fillDropDown(selectSupplier, "Select Supplier", suppliers, "name");  

    //taking data to supplier --  function is defined under commonFunction    
    const purchaseorders = getServiceRequest('purchaseorder/alldata');
    // reciving data from db to frontend

    fillDropDown(selectPurchaseOrder, "Select Purchase Order", purchaseorders, "name");

   //get today's date
   let currentDate = new Date();

   //create a copy for the minimum date (14 days ago)
   let minDate = new Date(currentDate);
   minDate.setDate(currentDate.getDate()-14);

   //create a copy for the maximum date (today)
    let maxDate = new Date(currentDate);
    maxDate.setDate(currentDate.getDate());

    //function to convert Date object to YYYY-MM-DD format
    function formatDateTOYMD(dataOb) {
        let year = dataOb.getFullYear();
        let month = dataOb.getMonth()+1; //Months are [0-11];
        let day = dataOb.getDate();

        month = String(month).padStart(2, '0'); // → "07"   thani number ekak witharak thibena wita issarahata 0 add karanawa
        day = String(day).padStart(2, '0'); // → "04"       thani number ekak witharak thibena wita issarahata 0 add karanawa
          
        return year + "-" + month + "-" + day;

    }

    //set min and max values on the date input
    dateDate.min = formatDateTOYMD(minDate);
    dateDate.max = formatDateTOYMD(maxDate);


    //main form eken inner form eka refresh karayi. 
    refreshGrnInnerForm();
}

//define function for check item exsistance ---- inner form eke thiyena item ekak item drop down eken nawatha select karanna bari wiya yuthui
const checkItemExt = () => {
    let selectedItem = JSON.parse(selectItem.value);
    //selectedItem eka inner table ekata use karana list eke availableda balima
    //main eke thiyena list ekata map kara inner object eka. remove kirimata pera exsisting index eka soya ganima. map wenawada balanna on orderitem eken illa gannawa item id eka eyage id eka. indexOf walin balanawa pass karana dataOb eketh innawa item_id.id lesa
    let extIndex = grn.grnHasItemList.map(poitem => poitem.item_id.id).indexOf(selectedItem.id);
    //if index is exsited
    if (extIndex > -1) {
        window.alert("Selected Item already exisist...!");

        //call inner form
        refreshGrnInnerForm();
    } else {  //if index isn't exsited
        //item ekata adala price eka auto ganima
    }


}


//define function for refresh inner form
const refreshGrnInnerForm = () => {
    //create object
    grnHasItem = new Object();

    //inner form edit wimedi item eka unable kara yuthui
    selectItem.disabled = "";

    //taking data to item --  function is defined under commonFunction    
    const items = getServiceRequest('/item/alldata');
    // reciving data from db to frontend

    fillDropDownTwo(selectItem, "Select Item", items, "itemno", "itemfullname");


    //item eka dynamic value nisai clean kare naththe
    textUnitPrice.value = "";
    textUnitPrice.disabled = "disabled";
    textQuantity.value = "";
    textLinePrice.value = "";
    textLinePrice.disabled = "disabled";
    // remove js validation colour for main form
    setDefualt([selectItem, textUnitPrice, textQuantity, textLinePrice]);

    grnInnerButtonEdit.style.visibility = "hidden";
    grnInnerButtonSubmit.style.visibility = "visible";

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


    // call fillDataIntoInnerTable function(tableBodyId ,dataList,columnList,editFunction, deleteFunction)
    //  ok this both fillDataIntoTableOne & fillDataIntoTableTwo
    fillDataIntoInnerTableTwo(tableGrnInnerBody, grn.grnHasItemList, columnList, editGrnInnerFunction, deleteGrnInnerFunction, true); //these last two should define
    // buttonvisibility default value is true. if not need to visible I can add false before end of paranthase

    let totalAmount = 0.00;
    for (const orderitem of grn.grnHasItemList) {
        totalAmount = parseFloat(totalAmount) + parseFloat(orderitem.lineprice);
    }
    if (totalAmount != 0.00) {
        textTotalAmount.value = totalAmount.toFixed(2);
        grn.totalamount = textTotalAmount.value;
        textTotalAmount.style.border = "3px dashed green";
    }

}

const getItem = (dataOb, index) => {
    return dataOb.item_id.itemfullname;
}

const buttonGrnInnerSubmit = () => {
    console.log(grnHasItem);
    // need to user confirmation
    let userConfirm = window.confirm("Are You Sure to add Following Item..?" +
        // add details of Purchase Order
        "\n Grn Item : " + grnHasItem.item_id.itemfullname +   //get displayed property
        "\n Grn Unit Price : " + grnHasItem.unitprice +
        "\n Grn Quantity : " + grnHasItem.quantity +
        "\n Grn Line Price : " + grnHasItem.lineprice
    );
    // whether check user confirm or not 
    if (userConfirm) {        //pass boolean
        window.alert("Item Added Successfully");
        //main eke thiyena list ekata push kara inner object eka
        //grn object eka grnHasItemList ekata push karanawa grnHasItem inner object ekata
        grn.grnHasItemList.push(grnHasItem);
        //call inner form
        refreshGrnInnerForm();
    }

}

//define function for generateLinePrice
const generateLinePrice = () => {
    if (textQuantity.value > 0) {
        let quantity = textQuantity.value; //get value of the quantity
        let unitPrice = textUnitPrice.value; //get value of the unit price  
        let linePrice = (parseFloat(unitPrice) * parseFloat(quantity));

        textLinePrice.value = parseFloat(linePrice).toFixed(2); // convert a value to a floating-point number and then format it to 2 decimal places.
        grnHasItem.lineprice = textLinePrice.value;  //binding value
        textLinePrice.style.border = "3px dashed green";
    } else {
        grnHasItem.quantity = null;
        grnHasItem.lineprice = null;

        textQuantity.style.border = "3px dashed red";
        textLinePrice.style.border = "1px solid #ced4da";
        textLinePrice.value = "";
    }

}

//define function for generateNetAmount
// const generateNetAmount = () => {
//     if (textDiscountRate.value > 0) {
//         let discountamount = textDiscountRate.value; //get value of the discountamount
//         let totalamount = textTotalAmount.value; //get value of the totalamount  
//         let netamount = (parseFloat(totalamount) - parseFloat(discountamount));

//         textNetAmount.value = parseFloat(netamount).toFixed(2); // convert a value to a floating-point number and then format it to 2 decimal places.
//         grn.netamount = textNetAmount.value;  //binding value
//         textNetAmount.style.border = "3px dashed green";
//     } else {
//         grn.discountamount = null;
//         grn.netamount = null;

//         textDiscountRate.style.border = "3px dashed red";
//         textNetAmount.style.border = "1px solid #ced4da";
//         textNetAmount.value = "";
//     }

// }


//define function for inner Edit
const buttonGrnInnerEdit = () => {
    console.log(grnHasItem);

    if (grnHasItem.quantity != oldGrnHasItem.quantity) {
        // need to user confirmation
        let userConfirm = window.confirm("Are You Sure to Update Following Changes ..?");
        // whether check user confirm or not 
        if (userConfirm) {   //pass boolean
            window.alert("Updated Successfully");
            //grnHasItem object eka assign karanawa grn.grnHasItemList eka innerFormIndex array ekata
            //editGrnInnerFunction wala thiyena index eka assign karala thiyenawa, innerFormIndex ekata 
            grn.grnHasItemList[innerFormIndex] = grnHasItem; //innerFormIndex meya liwwa editGrnInnerFunction = () =>{} yatathe
            //call inner form
            refreshGrnInnerForm();
        } else {
            window.alert("Form hasn't any Changes.....!");
        }

    }
}


//define function for inner Edit for table
const editGrnInnerFunction = (dataOb, index) => {

    innerFormIndex = index;     //meya assign kara buttonGrnInnerEdit = () => {} yatathe

    grnHasItem = JSON.parse(JSON.stringify(dataOb));
    oldGrnHasItem = JSON.parse(JSON.stringify(dataOb));

    //taking data to item --  function is defined under commonFunction    
    items = getServiceRequest('/item/list'); // item/list list eken karanne awashya data witharak genwima
    // reciving data from db to frontend

    fillDropDownTwo(selectItem, "Select Item", items, "itemno", "name", grnHasItem.item_id.itemno);
    

    //inner form edit wimedi item eka unable kara yuthui
    selectItem.disabled = "disabled";
    //item eka dynamic value nisai clean kare naththe
    textUnitPrice.value = parseFloat(grnHasItem.unitprice);
    textQuantity.value = grnHasItem.quantity;
    textLinePrice.value = parseFloat(grnHasItem.lineprice);


    grnInnerButtonEdit.style.visibility = "visible";
    grnInnerButtonSubmit.style.visibility = "hidden";


}


const deleteGrnInnerFunction = (dataOb, index) => {
    console.log(grnHasItem);
    // need to user confirmation
    let userConfirm = window.confirm("Are You Sure to Remove Following Item..?" +
        // add details of Purchase Order
        "\n Grn Item : " + dataOb.item_id.name +   //get displayed property
        "\n Grn Unit Price : " + dataOb.unitprice +
        "\n Grn Quantity : " + dataOb.quantity +
        "\n Grn Line Price : " + dataOb.lineprice
    );
    // whether check user confirm or not 
    if (userConfirm) {        //pass boolean
        window.alert("Item Remove Successfully");
        //main eke thiyena list ekata map kara inner object eka. remove kirimata pera exsisting index eka soya ganima. map wenawada balanna on orderitem eken illa gannawa item id eka eyage id eka. indexOf walin balanawa pass karana dataOb eketh innawa item_id.id lesa
        let extIndex = grn.grnHasItemList.map(orderitem => orderitem.item_id.id).indexOf(dataOb.item_id.id);
        //if notequal extIndex -1
        if (extIndex != -1) {
            //me list eken remove karanawa exsisting index eke sita 1 k
            grn.grnHasItemList.splice(extIndex, 1);

        }
        //call inner form

        refreshGrnInnerForm();
    }
}

// refresh table area
// create a function dueto refresh table area submit,update,delete 

const refreshGrnTable = () => {

    //taking data to grn --  function is defined under commonFunction     
    let grns = getServiceRequest('/grn/alldata');
    // reciving data from db to frontend


    // data types
    // string  = string / date / number
    // function = object / array / boolean
    // decimal = price

    let columnList = [
        { columnName: getsupplier, dataType: "function" },
        { columnName: getpurchaseorder, dataType: "function" },
        { columnName: "supplierinvoiceno", dataType: "string" },
        { columnName: "netamount", dataType: "decimal" },
        { columnName: getgrnstatus, dataType: "function" } // function name use for columnName. grn status is object. so dataType is function


    ];

    // call fillDataIntoTable function(tableBodyId ,dataList ,editFunction, deleteFunction, viewFunction)
    //  ok this both fillDataIntoTableOne & fillDataIntoTableTwo
    fillDataIntoTableThree(tableGrnBody, grns, columnList, grnView); //these last one should define
    // buttonvisibility default value is true. if not need to visible I can add false before end of paranthase


    // fillDataIntoTableThree(tableSupplierBody, pricelists, columnList,true);

    // this option use after fill data into table
    //identify table in jQuery and call function of DataTable 
    $('#tableGrn').DataTable();
}

const getsupplier = (dataOb) => {
    return dataOb.supplier_id.name;  
}

const getpurchaseorder = (dataOb) => {
    return dataOb.purchaseorder_id.name;  
}


const getgrnstatus = (dataOb) => {

    //if value is equale to Received 
    if (dataOb.grnstatus_id.name == "Received") {
        //if value is equale to Received it should background color is green and p-2   
        return "<p class ='p-2 bg-success fw-bold text-center'>" + dataOb.grnstatus_id.name;
    }
    //if value is equale to Completed
    if (dataOb.grnstatus_id.name == "Completed") {
        //if value is equale to Completed it should background color is red and p-2   
        return "<p class ='p-2 bg-danger fw-bold text-center'>" + dataOb.grnstatus_id.name;
    }
}


// define function
// call columnName and pass to it dataOb
const getGrnItemList = (dataOb) => {
    return dataOb.item_id.name;
}


// define function for view/print grn record
//  dataOb = represent this all value of relevent row
// index = identify which row is viewed
const grnView = (dataOb, index) => {
    console.log("View", dataOb, index);


    // option 2

    tdGrnNo.innerText = dataOb.grnno;
    tdGrnSupplierInvoiceNo.innerText = dataOb.supplierinvoiceno;
    tdGrnSupplier.innerText = dataOb.supplier_id.name;
    tdGrnReceivedDate.innerText = dataOb.recievedate;
    tdGrnPurchaseOrder.innerText = dataOb.purchaseorder_id.name;
    tdGrnStatus.innerText = dataOb.grnstatus_id.name;
    tdGrnTotalAmount.innerText = dataOb.totalamount;
    tdGrnDiscountRate.innerText = dataOb.discountrate;
    tdGrnNetAmount.innerText = dataOb.netamount;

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


    // call fillDataIntoInnerTable function(tableBodyId ,dataList,columnList,editFunction, deleteFunction)
    //  ok this both fillDataIntoTableOne & fillDataIntoTableTwo
    fillDataIntoInnerTableTwo(tablePrintGrnInnerBody, dataOb.grnHasItemList, columnList, editGrnInnerFunction, deleteGrnInnerFunction, false); //these last two should define

    // open model
    $("#grnModalView").modal("show");  


}

// define print function in modal
const buttonPrintRow = () => {

    // open a new tab from exisisting place
    let newWindow = window.open();  
    //  change name in browser using js 
    let printView = "<head><title>GRN Management</title><link rel='stylesheet' href='bootstrap-5.2.3-dist/css/bootstrap.min.css'></head>" + "<body>" + grnTableView.outerHTML + "</body>";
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
    if (grn.supplier_id.name == null) {    //grn requiredate null nam, exisiting errors thiyenawanam concate karanawa string new line ekak daala errors kiyana variable ekata assigin karanawa
        errors = errors + "Please Enter Supplier ...! \n";
    }
    // status is object dueto set direct property 
    if (grn.grnstatus_id.name == null) {
        errors = errors + "Please Select Status ...! \n";
    }
    if (grn.totalamount == null) {
        errors = errors + "Please Enter Total Amount ...! \n";
    }
    if (grn.grnHasItemList.length == 0) {
        errors = errors + "Please Select Grn Item...! \n";
    }


    return errors; //errors thiyenawanam errors return karanawa. errors nathnam string return karanawa   286  let errors = "";
}

// grn form submit event function
const buttonGrnSubmit = () => {
    console.log(grn); //grn is object in frontend  

    // check form error for required element
    //  return error here
    let errors = checkFormError();
    if (errors == "") {
        // errors not exisist
        // need to user confirmation
        let userConfirm = window.confirm("Are You Sure to add Following Grn..?" +
            // add details of grn
            "\n Grn Supplier : " + grn.supplier_id.name +
            "\n Grn Status : " + grn.grnstatus_id.name +  //get displayed property       
            "\n Grn Total Amount : " + grn.totalamount

        );

        // whether check user confirm or not 
        if (userConfirm) {        //pass boolean
            // if user confirm == call post service for pass data object to backend       
            //getHTTPServiceRequest() is defined in commonFunction
            let postResponse = getHTTPServiceRequest("/grn/insert", "POST", grn); //url,method,data object
            // if data object passed to backend
            if (postResponse == "OK") {
                window.alert("Save Successfully");
                // object save database
                //  only refresh table
                refreshGrnTable();
                //  only refresh form
                refreshGrnForm();
                //  when submit button click in form after close collapse
                $("#grnFormCollapse").collapse("hide");

            } else {
                // if data object not pass to backend it hasn't problem
                window.alert("Failed to Submit \n" + postResponse);
            }

        }

    } else {
        window.alert("Form has following error \n" + errors);

    }


}

//define function for filter -- grn module eke supplierwa select karama e supplierge purchaseorder eke status eka recived wena orders purchase order dropdown ekata enna oni.
const filterSupplierOrderBySupplier = () => {
    //taking data to grn --  function is defined under commonFunction    
    const grns = getServiceRequest("/purchaseOrder/getSupplierOrderBysupplierSupplierStatus?supplier_id=" + JSON.parse(selectSupplier.value).id);
    // reciving data from db to frontend
    //json pass kare supplier drop down eakak nisa. dropdown eke selected value eka illagannwa eyin ena object eke primary key eka illagannawa.
    fillDropDown(selectPurchaseOrder, "Select Purchase Order", grns, "purchaseorderno");

}


//total amount eken discount rate eka calculate wela net amount eka generate kirima
  const generateNetAmount = ()=>{
     let discountValue = textDiscountRate.value;
     let totalAmount = textTotalAmount.value;
     let netAmount = 0;   //start discount rate eka zero

   // netAmount = parseFloat(totalAmount)*parseFloat(discountValue)/100;  //100 n devide kare calculation eka wenna precentage ekak lesa nisa
    netAmount =  parseFloat(totalAmount) - parseFloat(totalAmount)*parseFloat(discountValue)/100;  //discount ekak nam, total amount eken adu karanawa
   // netAmount =  parseFloat(totalAmount) + parseFloat(totalAmount)*parseFloat(discountValue)/100; //tax ekak nam, total amount eka akathu karanawa


     //finaly value eka daane net amount ekata
    textNetAmount.value = parseFloat(netAmount).toFixed(2);   //value eka decimal kirimata parseFloat() kare
    textNetAmount.style.border = "3px dashed green";  //color kirima
    grn.netamount = textNetAmount.value  //bind kirima. reason - data pass kirima backend ekata
    grn.discountamount = textDiscountRate.value

    
}