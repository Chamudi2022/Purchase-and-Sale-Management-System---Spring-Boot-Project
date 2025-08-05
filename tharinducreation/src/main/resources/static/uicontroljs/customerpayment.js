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

    refreshCustomerPaymentTable();
    refreshCustomerPaymentForm();



});

// refresh form
const refreshCustomerPaymentForm = () => {


    //1 create global object
    // reason ==  2 define properties in created object (in validation)
    //  3 if value is valid and create property and value set to property within object (in validation)

    customerpayment = new Object();

    // should clean text element
    formCustomerPayment.reset();

    // remove js validation colour
    setDefualt([selectCustomer, selectCustomerInvoice, selectStatus, selectPayMethod, textTransferNo, TransferDate, textDepositNo, depositDate, textCheckNo, checkDate, textInvoiceAmount, textPaidAmount, textBalanceAmount]);

    selectStatus.style.border = "3px dashed green";

    //set button visibility
    customerpaymentButtonSubmit.style.visibility = "visible";



    //taking data to customerPaymentStatuses --  function is defined under commonFunction    
    const customerPaymentStatuses = getServiceRequest('customerpaymentstatus/alldata');
    // reciving data from db to frontend

    //taking data to customerpaymentcustomer --  function is defined under commonFunction    
    const customers = getServiceRequest('customer/alldata');
    // reciving data from db to frontend

    //taking data to customerpaymentsupplier --  function is defined under commonFunction    
    const customerInvoices = getServiceRequest('customerinvoice/alldata');
    // reciving data from db to frontend

    //taking data to customerPayMethod --  function is defined under commonFunction    
    const customerPayMethods = getServiceRequest('customerpaymethod/alldata');
    // reciving data from db to frontend


    fillDropDown(selectStatus, "Select Customer Payment Status", customerPaymentStatuses, "name");
    selectStatus.value = JSON.stringify(customerPaymentStatuses[1]); //selected value eka ganne string walin. emanisa JSON.stringify kare
    //value is binded to object
    customerpayment.customerpaymentstatus_id = JSON.parse(selectStatus.value);
    fillDropDown(selectCustomer, "Select Customer", customers, "name");
    fillDropDown(selectCustomerInvoice, "Select Customer Invoice", customerInvoices, "customerinvoiceno");
    fillDropDown(selectPayMethod, "Select Customer Pay Methods", customerPayMethods, "name");

}



const generatePayMethod = () => {
    let paymethod = JSON.parse(selectPayMethod.value);  //json parse kare pay method wala thiyenne string nisa
    selectPayMethod.style.border = "3px dashed green";
    //paymethod yanu object ekak nisa ehi name eka balanawa.
    if (paymethod.name == "Check") {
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

}

//define function for generateBalanceAmount
let minpaidamount = 1000;
const generateBalanceAmount = () => {
    let paidamount = textPaidAmount.value; //get value of the paidamountamount
    let invoiceamount = textInvoiceAmount.value; //get value of the invoiceamount   
    if (textPaidAmount.value > 0 && parseFloat(invoiceamount) >= parseFloat(paidamount)) {
        // let paidamount = textPaidAmount.value; //get value of the paidamountamount
        // let invoiceamount = textInvoiceAmount.value; //get value of the invoiceamount  
        let balanceamount = (parseFloat(invoiceamount) - parseFloat(paidamount));

        textBalanceAmount.value = parseFloat(balanceamount).toFixed(2); // convert a value to a floating-point number and then format it to 2 decimal places.
        customerpayment.balanceamount = textBalanceAmount.value;  //binding value
        textBalanceAmount.style.border = "3px dashed green";
    } else {
        customerpayment.paidamount = null;
        customerpayment.balanceamount = null;

        textPaidAmount.style.border = "3px dashed red";
        textBalanceAmount.style.border = "1px solid #ced4da";
        textBalanceAmount.value = "";
    }

}

// refresh table area
// create a function dueto refresh table area submit,update,delete 

const refreshCustomerPaymentTable = () => {

    //taking data to customerpayment --  function is defined under commonFunction     
    let customerpayments = getServiceRequest('/customerpayment/alldata');
    // reciving data from db to frontend


    // data types
    // string  = string / date / number
    // function = object / array / boolean
    //decimal = price
    let columnList = [
        { columnName: "customerpaymentno", dataType: "string" },
        { columnName: "paymethod", dataType: "string" },
        { columnName: "invoiceamount", dataType: "decimal" },
        { columnName: "paidamount", dataType: "decimal" },
        { columnName: "balanceamount", dataType: "decimal" },
        { columnName: getcustomerpaymentstatus, dataType: "function" },   // function name use for columnName. customerpaymentStatus is object. so dataType is function  

    ];


    // call fillDataIntoTable function(tableBodyId ,dataList ,editFunction, deleteFunction, viewFunction)
    //  ok this both fillDataIntoTableOne & fillDataIntoTableTwo
    fillDataIntoTableThree(tableCustomerPaymentBody, customerpayments, columnList, customerpaymentView); //these last three should define
    // buttonvisibility default value is true. if not need to visible I can add false before end of paranthase


    // fillDataIntoTableThree(tableItemBody, customer, columnList,true);

    // this option use after fill data into table
    //identify table in jQuery and call function of DataTable 
    $('#tableCustomerPayment').DataTable();

}

// define function
// call columnName and pass to it dataOb
const getcustomerpaymentstatus = (dataOb) => {

    //if value is equale to Recieved 
    if (dataOb.customerpaymentstatus_id.name == "Recieved") {
        //if value is equale to Recieved it should background color is green and p-2   
        return "<p class ='p-2 bg-success fw-bold text-center'>" + dataOb.customerpaymentstatus_id.name;
    }

    //if value is equale to Not Recieved   
    if (dataOb.customerpaymentstatus_id.name == "Not Recieved") {
        //if value is equale to  Not Recieved   it should background color is red and p-2   
        return "<p class ='p-2 bg-danger fw-bold text-center'>" + dataOb.customerpaymentstatus_id.name;
    }
}


// define function for view/print customerpayment record
//  dataOb = represent this all value of relevent row
// index = identify which row is viewed
const customerpaymentView = (dataOb, index) => {
    console.log("View", dataOb, index);


    // option 2

    tdCustomerPaymentNo.innerText = dataOb.customerpaymentno;
    tdCustomerPaymentStatus.innerText = dataOb.customerpaymentstatus_id.name;
    tdCustomerPayMethod.innerText = dataOb.customerpaymethod_id.name;
    tdCustomerPaymentInvoiceAmount.innerText = dataOb.invoiceamount;
    tdCustomerPaymentPaidAmount.innerText = dataOb.paidamount;
    tdCustomerPaymentBalanceAmount.innerText = dataOb.balanceamount;

    // open model
    $("#customerpaymentModalView").modal("show");


}

// define print function in modal
const buttonPrintRow = () => {

    // open a new tab from exisisting place
    let newWindow = window.open();
    //  change name in browser using js 
    let printView = "<head><title>Customer Payment Management</title><link rel='stylesheet' href='bootstrap-5.2.3-dist/css/bootstrap.min.css'></head>" + "<body>" + customerpaymentTableView.outerHTML + "</body>";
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

    // customerinvoice_id is object dueto set direct property 
    if (customerpayment.customerinvoice_id == null) {
        errors = errors + "Please Select Customer Invoice ...! \n";
    }
    // customerpaymentstatus_id is object dueto set direct property 
    if (customerpayment.customerpaymentstatus_id == null) {
        errors = errors + "Please Select Status ...! \n";
    }
    // customerpaymethod_id is object dueto set direct property 
    if (customerpayment.customerpaymethod_id == null) {
        errors = errors + "Please Select Customer Pay Method ...! \n";
    }
    if (customerpayment.invoiceamount == null) {
        errors = errors + "Please Enter Invoice Amount ...! \n";
    }
    if (customerpayment.paidamount == null) {
        errors = errors + "Please Select Paid Amount ...! \n";
    }
    if (customerpayment.balanceamount == null) {
        errors = errors + "Please Select Balance Amount ...! \n";
    }

    return errors;
}

// item form submit event function
const buttonCustomerPaymentSubmit = () => {
    console.log(customerpayment); // customerpayment is object in frontend

    // check form error for required element
    //  return error here
    let errors = checkFormError();
    if (errors == "") {
        // errors not exisist
        // need to user confirmation
        let userConfirm = window.confirm("Are You Sure to add Following Customer Payment..?" +
            // add details of customerpayment

            "\n Customer Payment Invoice : " + customerpayment.customerinvoice_id.name +  //get displayed property
            "\n Customer Payment Status : " + customerpayment.customerpaymentstatus_id.name +  //get displayed property
            "\n Customer Payment Invoice Amount : " + customerpayment.invoiceamount +
            "\n Customer Payment Paid Amount: " + customerpayment.paidamount +
            "\n Customer Payment Balance Amount : " + customerpayment.balanceamount

        );

        // whether check user confirm or not 
        if (userConfirm) {        //pass boolean
            // if user confirm == call post service for pass data object to backend
            //getHTTPServiceRequest() is defined in commonFunction
            let postResponse = getHTTPServiceRequest("/customerpayment/insert", "POST", customerpayment); //url,method,data object
            // if data object passed to backend
            if (postResponse == "OK") {
                window.alert("Save Successfully");
                // object save database
                //  only refresh table
                refreshCustomerPaymentTable();
                //  only refresh form
                refreshCustomerPaymentForm();
                //  when submit button click in form after close collapse
                $("#customerpaymentFormCollapse").collapse("hide");

            } else {
                // if data object not pass to backend it hasn't problem
                window.alert("Failed to Submit \n" + postResponse);
            }

        }

    } else {
        window.alert("Form has following error \n" + errors);

    }


}

// customer order module eke Customer Pay Type eka lesa Cash select karoth, customer order form eka submit karata passe customer Payment module eke pay type eka cash lesa select wiya yuthui
//customer invoice eke customer order object eka thiyenawa. customer order object eke customer pay type eka thiyenawa. pay type eka(customer order form eke thiyena) lesa cash select karoth customer order form eka submit karama customer payment form eke pay method eka cash lesa select wiya yuthui
//customer order eka dammama customer invoice eka create karanawa. customer invoice ekata customer payment karanne
let selectCustomerInvoiceElement = document.querySelector("#selectCustomerInvoice");
selectCustomerInvoiceElement.addEventListener("change", () => {
    let customerinvoice = JSON.parse(selectCustomerInvoice.value);  //catch customerinvoice object and assign customerinvoice variable
    console.log(customerinvoice);
    const customerPayMethods = getServiceRequest('customerpaymethod/alldata');
    selectPayMethod.style.border = "3px dashed green";

    if (customerinvoice.customerorder_id.customerpaytype_id.name == "Cash") { //customer invoice table eke customer order object eka thiyenawa customer order form eke customer pay type object ekea thiyenawa, object ekaknam object_id.name lesa liyanne
        //cash eka refill karanna    

        selectPayMethod.value = JSON.stringify(customerPayMethods[1]); //selected value eka ganne string walin. emanisa JSON.stringify kare

        //code karana module ekata bind karanne
        customerpayment.customerpaymethod_id = selectPayMethod.value; //bind kirima
        selectCustomerInvoiceElement.style.border = "3px dashed green";

    }
    // if (customerinvoice.customerorder_id.customerpaytype_id.name == "Deposit") { //customer invoice table eke customer order object eka thiyenawa customer order form eke customer pay type object ekea thiyenawa, object ekaknam object_id.name lesa liyanne
    //     //cash eka refill karanna    

    //     selectPayMethod.value = JSON.stringify(customerPayMethods[2]); //selected value eka ganne string walin. emanisa JSON.stringify kare

    //     //code karana module ekata bind karanne
    //     customerpayment.customerpaymethod_id = selectPayMethod.value;  //bind kirima
    //     selectCustomerInvoiceElement.style.border = "3px dashed green";

    // }
    if (customerinvoice.customerorder_id.customerpaytype_id.name == "Check") { //customer invoice table eke customer order object eka thiyenawa customer order form eke customer pay type object ekea thiyenawa, object ekaknam object_id.name lesa liyanne
        //cash eka refill karanna    

        selectPayMethod.value = JSON.stringify(customerPayMethods[3]); //selected value eka ganne string walin. emanisa JSON.stringify kare

        //code karana module ekata bind karanne
        customerpayment.customerpaymethod_id = selectPayMethod.value;  //bind kirima
        selectCustomerInvoiceElement.style.border = "3px dashed green";

    }
    // if (customerinvoice.customerorder_id.customerpaytype_id.name == "Online Transfer") { //customer invoice table eke customer order object eka thiyenawa customer order form eke customer pay type object ekea thiyenawa, object ekaknam object_id.name lesa liyanne
    //     //cash eka refill karanna    

    //     selectPayMethod.value = JSON.stringify(customerPayMethods[4]); //selected value eka ganne string walin. emanisa JSON.stringify kare

    //     //code karana module ekata bind karanne
    //     customerpayment.customerpaymethod_id = selectPayMethod.value;  //bind kirima
    //     selectCustomerInvoiceElement.style.border = "3px dashed green";

    // }



    //pay method ekata value eka auto ena nisa e value ekata adala pay method eka pamanak display wima. ex: pay method check nam, check no and check date
    generatePayMethod();


});




// //customer payment form eke thiyena, customer invoice drop down ekata enna oni customer ta adala invoice no eka.
// let selectCustomerElement = document.querySelector("#selectCustomer");
// selectCustomer.addEventListener("change", () => {
//     let customer = JSON.parse(customerpayment.customerinvoice_id.customerorder_id.name);  //catch customerinvoice object and assign customerinvoice variable
//     console.log(customer);
//     //code karana module ekata bind karanne
//     // customerpayment.customer = grn.netamount;  //bind kirima
//     // textTotalAmount.value = grn.netamount;
//     textTotalAmount.style.border = "3px dashed green";
//     selectCustomerElement.style.border = "3px dashed green";
// });


//customer payment form eke thiyeana invoice amount ekata value eka enne form eke thiyena net amount eke value eka
let selectCustomerInvoiceElementTwo = document.querySelector("#selectCustomerInvoice");
selectCustomerInvoiceElementTwo.addEventListener("change", () => {
    let invoice = customerpayment.customerinvoice_id;
    let customerinvoicenetamount = parseFloat(invoice.netamount) - parseFloat(invoice.paidamount)
    //let customerinvoicetwo = JSON.parse(selectCustomerInvoice.value);  //catch customerinvoice object and assign customerinvoice variable
    //console.log(customerinvoicetwo);
    //code karana module ekata bind karanne
    customerpayment.invoiceamount = customerinvoicenetamount;  //bind kirima
    textInvoiceAmount.value = customerinvoicenetamount;
    textInvoiceAmount.style.border = "3px dashed green";
    selectCustomerInvoiceElementTwo.style.border = "3px dashed green";
});




// const filterCustomerInvoiceByCustomer = () => {
//     let customerInvoices = getServiceRequest('/customerpayment/bytypecategory?type=' + JSON.parse(selectTestType.value), id + "&category=" + JSON.parse(selectTestCategory.value).id); // aniwaryen json pass karanna oni dynamic drop down nisa. drop down static nam just value use karanna puluwan
//     // reciving data from db to frontend
//     //json pass kare item drop down eakak nisa. dropdown eke selected value eka illagannwa eyin ena object eke primary key eka illagannawa.
//     fillDropDownTwo(selectAllSupplier, "Select Supplier", suppliers, "supplierno", "name");


// }


// customer invoice module eke customer kenek select karama ema customerta adala
    // customer invoice no eka customer invoice drop down ekata enna oni
    const filterCustomerInvoiceByCustomer = () => {
    //taking data to supplier --  function is defined under commonFunction    
    const customerInvoices = getServiceRequest("/customerinvoice/getListWithCustomerInvoiceByCustomer/" + JSON.parse(selectCustomer.value).id);
    // reciving data from db to frontend
    //json pass kare item drop down eakak nisa. dropdown eke selected value eka illagannwa eyin ena object eke primary key eka illagannawa.
    fillDropDown(selectCustomerInvoice, "Select Customer Invoice No", customerInvoices, "customerinvoiceno");

}
