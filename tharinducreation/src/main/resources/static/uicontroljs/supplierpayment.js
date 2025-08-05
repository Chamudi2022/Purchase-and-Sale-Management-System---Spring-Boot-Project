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

    refreshSupplierPaymentTable();
    refreshSupplierPaymentForm();



});

// refresh form
const refreshSupplierPaymentForm = () => {


    //1 create global object
    // reason ==  2 define properties in created object (in validation)
    //  3 if value is valid and create property and value set to property within object (in validation)

    supplierpayment = new Object();

    // should clean text element
    formSupplierPayment.reset();

    // remove js validation colour
    setDefualt([selectSupplier,selectGrn,selectStatus,textTotalAmount,textPaidAmount,textBalanceAmount, selectPayMethod,]);

    selectStatus.style.border = "3px dashed green";

    //set button visibility
    supplierpaymentButtonSubmit.style.visibility = "visible";   
    


    //taking data to supplierPaymentStatuses --  function is defined under commonFunction    
    const supplierPaymentStatuses = getServiceRequest('supplierpaymentstatus/alldata');
    // reciving data from db to frontend

    //taking data to supplierpaymentsupplier --  function is defined under commonFunction    
    const Suppliers = getServiceRequest('supplier/alldata');
    // reciving data from db to frontend

    //taking data to supplierPaymentGrn --  function is defined under commonFunction    
    const Grns = getServiceRequest('grn/alldata');
    // reciving data from db to frontend

    //taking data to supplierPaymentPayMethod --  function is defined under commonFunction    
    const PayMethods = getServiceRequest('customerpaymethod/alldata');
    // reciving data from db to frontend

    fillDropDown(selectStatus, "Select Supplier Payment Status",supplierPaymentStatuses , "name");
    selectStatus.value = JSON.stringify(supplierPaymentStatuses[0]); //selected value eka ganne string walin. emanisa JSON.stringify kare
    //value is binded to object
    supplierpayment.supplierpaymentstatus_id = JSON.parse(selectStatus.value);
    fillDropDown(selectSupplier, "Select Supplier", Suppliers, "name");     
    fillDropDown(selectGrn, "Select Grn", Grns, "name");
    fillDropDown(selectPayMethod, "Select Pay Method", PayMethods, "name");
    
}

//selectPayMethod yanu pay method eke id eka. it assign to the selectPayMethodElement variable
let selectPayMethodElement = document.querySelector("#selectPayMethod");
selectPayMethodElement.addEventListener("change" , () =>{
    let paymethod = JSON.parse(selectPayMethodElement.value);  //json parse kare pay method wala thiyenne string nisa
    selectPayMethodElement.style.border = "3px dashed green";
    //paymethod yanu object ekak nisa ehi name eka balanawa.
    if (paymethod.name == "Cheque") {
        fullCheckNo.style.visibility = "visible";
        fullCheckDate.style.visibility = "visible";
        fullDepositNo.style.visibility = "hidden";
        fullDepositDateTime.style.visibility = "hidden";
        fullTransferNo.style.visibility = "hidden";
        fullTransferDateTime.style.visibility = "hidden";
    }
    //paymethod yanu object ekak nisa ehi name eka balanawa.
    if (paymethod.name == "Deposit") {
        fullDepositNo.style.visibility = "visible";
        fullDepositDateTime.style.visibility = "visible";
        fullTransferNo.style.visibility = "hidden";
        fullTransferDateTime.style.visibility = "hidden";
        fullCheckNo.style.visibility = "hidden";
        fullCheckDate.style.visibility = "hidden";
    }
    //paymethod yanu object ekak nisa ehi name eka balanawa.
    if (paymethod.name == "Online Transfer") {
        fullTransferNo.style.visibility = "visible";
        fullTransferDateTime.style.visibility = "visible";
        fullDepositNo.style.visibility = "hidden";
        fullDepositDateTime.style.visibility = "hidden";
        fullCheckNo.style.visibility = "hidden";
        fullCheckDate.style.visibility = "hidden";
    }
    //paymethod yanu object ekak nisa ehi name eka balanawa.
    if (paymethod.name == "Cash") {
        fullTransferNo.style.visibility = "hidden";
        fullTransferDateTime.style.visibility = "hidden";
        fullDepositNo.style.visibility = "hidden";
        fullDepositDateTime.style.visibility = "hidden";
        fullCheckNo.style.visibility = "hidden";
        fullCheckDate.style.visibility = "hidden";
    }
});



//define function for generateBalanceAmount
const generateBalanceAmount = () => {
    if (textPaidAmount.value > 0) {
        let paidamount = textPaidAmount.value; //get value of the paidamountamount
        let totalamount = textTotalAmount.value; //get value of the invoiceamount  
        let balanceamount = (parseFloat(totalamount) - parseFloat(paidamount));

        textBalanceAmount.value = parseFloat(balanceamount).toFixed(2); // convert a value to a floating-point number and then format it to 2 decimal places.
        supplierpayment.balanceamount = textBalanceAmount.value;  //binding value
        textBalanceAmount.style.border = "3px dashed green";
    } else {
        supplierpayment.paidamount = null;  
        supplierpayment.balanceamount = null;

        textBalanceAmount.style.border = "3px dashed red";
        textBalanceAmount.style.border = "1px solid #ced4da";
        textBalanceAmount.value = "";
    }

}

// refresh table area
// create a function dueto refresh table area submit,update,delete 

const refreshSupplierPaymentTable = () => {

    //taking data to supplierpayment --  function is defined under commonFunction     
    let supplierpayments = getServiceRequest('/supplierpayment/alldata');
    // reciving data from db to frontend


    // data types
    // string  = string / date / number
    // function = object / array / boolean
    //decimal = price
    let columnList = [
        { columnName: "paymentdetailsno", dataType: "string" },
        { columnName: getSupplier, dataType: "function" } , 
        { columnName: "totalamount", dataType: "decimal" },  
        { columnName: "paidamount", dataType: "decimal" },  
        { columnName: "balanceamount", dataType: "decimal" },                     
        { columnName: getsupplierpaymentstatus, dataType: "function" },   // function name use for columnName. supplierpaymentStatus is object. so dataType is function  
                               
    ];


    // call fillDataIntoTable function(tableBodyId ,dataList ,editFunction, deleteFunction, viewFunction)
    //  ok this both fillDataIntoTableOne & fillDataIntoTableTwo
    fillDataIntoTableThree(tableSupplierPaymentBody,supplierpayments , columnList, supplierpaymentView); //these last three should define
    // buttonvisibility default value is true. if not need to visible I can add false before end of paranthase


    // fillDataIntoTableThree(tableItemBody, customer, columnList,true);

    // this option use after fill data into table
    //identify table in jQuery and call function of DataTable 
    $('#tableSupplierPayment').DataTable();

}

// define function
// call columnName and pass to it dataOb
const getsupplierpaymentstatus = (dataOb) => {

    //if value is equale to Recieved 
    if (dataOb.supplierpaymentstatus_id.name == "Recieved") {
        //if value is equale to Recieved it should background color is green and p-2   
        return "<p class ='p-2 bg-success fw-bold text-center'>" + dataOb.supplierpaymentstatus_id.name;
    }

    //if value is equale to Not Recieved   
    if (dataOb.supplierpaymentstatus_id.name == "Not Received") {  
        //if value is equale to  Not Recieved   it should background color is red and p-2   
        return "<p class ='p-2 bg-danger fw-bold text-center'>" + dataOb.supplierpaymentstatus_id.name;
    }
}

const getSupplier = (dataOb) => {
    return dataOb.supplier_id.name;
}



// define function for view/print supplierpayment record
//  dataOb = represent this all value of relevent row
// index = identify which row is viewed
const supplierpaymentView = (dataOb, index) => {
    console.log("View", dataOb, index);


    // option 2

    tdSupplierPaymentNo.innerText = dataOb.paymentdetailsno;
    tdSupplierPaymentSupplier.innerText = dataOb.supplier_id.name;   
    tdSupplierPaymentStatus.innerText = dataOb.supplierpaymentstatus_id.name;
    tdSupplierPaymentTotalAmount.innerText = dataOb.totalamount;
    tdSupplierPaymentPaidAmount.innerText = dataOb.paidamount;
    tdSupplierPaymentBalanceAmount.innerText = dataOb.balanceamount;

    // open model
    $("#supplierpaymentModalView").modal("show");


}

// define print function in modal
const buttonPrintRow = () => {

    // open a new tab from exisisting place
    let newWindow = window.open();
    //  change name in browser using js 
    let printView = "<head><title>Supplier Payment Management</title><link rel='stylesheet' href='bootstrap-5.2.3-dist/css/bootstrap.min.css'></head>" + "<body>" + supplierpaymentTableView.outerHTML + "</body>";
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

     // supplier_id is object dueto set direct property 
    if (supplierpayment.supplier_id == null) {
        errors = errors + "Please Select Supplier ...! \n";
    }
    // grn_id is object dueto set direct property 
    if (supplierpayment.grn_id == null) {
        errors = errors + "Please Select Grn ...! \n";
    }
     // supplierpaymentstatus_id is object dueto set direct property 
     if (supplierpayment.supplierpaymentstatus_id == null) {
        errors = errors + "Please Select Status ...! \n";
    }
    if (supplierpayment.totalamount == null) {
        errors = errors + "Please Select Total Amount ...! \n";
    }
    if (supplierpayment.paidamount == null) {
        errors = errors + "Please Select Paid Amount ...! \n";
    }
    if (supplierpayment.balanceamount == null) {
        errors = errors + "Please Select Balance Amount ...! \n";
    }
   
    return errors;
}

// item form submit event function
const buttonSupplierPaymentSubmit = () => {  
    console.log(supplierpayment); // supplierpayment is object in frontend

    // check form error for required element
    //  return error here
    let errors = checkFormError();
    if (errors == "") {
        // errors not exisist
        // need to user confirmation
        let userConfirm = window.confirm("Are You Sure to add Following Supplier Payment..?" +
            // add details of supplierpayment

            "\n Supplier Payment Supplier : " + supplierpayment.supplier_id.name +  //get displayed property
            "\n Supplier Payment Grn : " + supplierpayment.grn_id.name +
            "\n Supplier Payment Status : " + supplierpayment.supplierpaymentstatus_id.name +  //get displayed property
            "\n Supplier Payment Total Amount : " + supplierpayment.totalamount +
            "\n Supplier Payment Paid Amount: " + supplierpayment.paidamount +
            "\n Supplier Payment Balance Amount : " + supplierpayment.balanceamount 
            // "\n Supplier Payment Note : " + supplierpayment.note

        );

        // whether check user confirm or not 
        if (userConfirm) {        //pass boolean
            // if user confirm == call post service for pass data object to backend
            //getHTTPServiceRequest() is defined in commonFunction
            let postResponse = getHTTPServiceRequest("/supplierpayment/insert", "POST", supplierpayment); //url,method,data object
            // if data object passed to backend
            if (postResponse == "OK") {
                window.alert("Save Successfully");
                // object save database
                //  only refresh table
                refreshSupplierPaymentTable();
                //  only refresh form
                refreshSupplierPaymentForm();
                //  when submit button click in form after close collapse
                $("#supplierpaymentFormCollapse").collapse("hide");

            } else {
                // if data object not pass to backend it hasn't problem
                window.alert("Failed to Submit \n" + postResponse);
            }

        }

    } else {
        window.alert("Form has following error \n" + errors);

    }


}

//define function for filter -- supplier payment module eke supplierwa select karama e supplierta adala grn enna oni status eka recived wena orders grn dropdown ekata enna oni.
const filterGrnOrderBySupplier = () => {
    //taking data to supplier payment --  function is defined under commonFunction    
    const supplierpayments = getServiceRequest("/supplierpayment/getGrnBysupplierGrnStatus?supplier_id=" + JSON.parse(selectSupplier.value).id);
    // reciving data from db to frontend
    //json pass kare supplier drop down eakak nisa. dropdown eke selected value eka illagannwa eyin ena object eke primary key eka illagannawa.
    fillDropDown(selectGrn, "Select Grn", supplierpayments, "grnno");

}


//supplier payment form eke thiyeana total amount ekata value eka enne grn form eke thiyena net amount eke value eka
let selectGrnElement = document.querySelector("#selectGrn");
selectGrnElement.addEventListener("change", () => {
    let grn = JSON.parse(selectGrn.value);  //catch customerinvoice object and assign customerinvoice variable
    console.log(grn);
    //code karana module ekata bind karanne
    supplierpayment.totalamount = grn.netamount;  //bind kirima
    textTotalAmount.value = grn.netamount;
    textTotalAmount.style.border = "3px dashed green";
    textSupplierPaymentElement.style.border = "3px dashed green";
});



