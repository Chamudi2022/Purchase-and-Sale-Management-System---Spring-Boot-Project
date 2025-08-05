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

    refreshSupplierTable();
    refreshSupplierForm();



});

// refresh form
const refreshSupplierForm = () => {

    //1 create global object
    // reason ==  2 define properties in created object (in validation)
    //  3 if value is valid and create property and value set to property within object (in validation)

    supplier = new Object();
    //selected item eken data yanne supplierslata adala list ekata. emanisa supplierslata list ekak hadaganna oni
    supplier.supplyItems = new Array(); //supplyItems this mentioned under supplier entity
    // should clean text element
    supplierForm.reset();

    // remove js validation colour
    setDefualt([textName, emailEmail, textMobileNo, textLandNo, textBankName, textBankBranchName, textBankAccountNo, textHolderName, textBuisnessRegistrationNo, selectStatus, textCreaditAmount, textAriaseAmount, textareaAddress]);

    selectStatus.style.border = "3px dashed green";

    //set button visibility
    supplierButtonSubmit.style.visibility = "visible";
    supplierButtonEdit.style.visibility = "hidden";


    //taking data to supplierStatuses --  function is defined under commonFunction    
    const supplierStatuses = getServiceRequest('supplierstatuses/alldata');
    // reciving data from db to frontend

    allItems = getServiceRequest('item/alldata');

    fillDropDown(selectStatus, "Select Supplier Status", supplierStatuses, "name");
    selectStatus.value = JSON.stringify(supplierStatuses[0]); //o index eka automatically select wiima. //selected value eka ganne string walin. emanisa JSON.stringify kare. value is binded to object reason array list eken value eka gattha nisa
    supplier.supplierstatus_id = JSON.parse(selectStatus.value);
    fillDropDown(selectAllItem, "", allItems, "itemfullname");
    fillDropDown(selectSlectedItem, "", supplier.supplyItems, "itemfullname"); //itemfullname yanu item name. item table eke thiyena column name eka
}

// refresh table area
// create a function dueto refresh table area submit,update,delete 

const refreshSupplierTable = () => {

    //taking data to supplier --  function is defined under commonFunction     
    let suppliers = getServiceRequest('supplier/alldata');
    // reciving data from db to frontend


    // data types
    // string  = string / date / number
    // function = object / array / boolean
    //decimal = price

    let columnList = [
        { columnName: "name", dataType: "string" },
        { columnName: "email", dataType: "string" },
        { columnName: "mobileno", dataType: "string" },
        { columnName: "creaditamount", dataType: "decimal" },
        { columnName: "ariaseamount", dataType: "decimal" },
        { columnName: getSupplierStatus, dataType: "function" } // function name use for columnName. supplier status is object. so dataType is function
    ];

    // call fillDataIntoTable function(tableBodyId ,dataList ,editFunction, deleteFunction, viewFunction)
    //  ok this both fillDataIntoTableOne & fillDataIntoTableTwo
    fillDataIntoTableThree(tableSupplierBody, suppliers, columnList, supplierEdit, supplierDelete, supplierView); //these last three should define
    // buttonvisibility default value is true. if not need to visible I can add false before end of paranthase


    // fillDataIntoTableThree(tableSupplierBody,suppliers , columnList,true);

    // this option use after fill data into table
    //identify table in jQuery and call function of DataTable 
    $('#tableSupplier').DataTable();
}

const getSupplierStatus = (dataOb) => {

    //if value is equale to Active
    if (dataOb.supplierstatus_id.name == "Active") {
        //if value is equale to Active it should background color is green and p-2   
        return "<p class ='p-2 bg-success fw-bold text-center'>" + dataOb.supplierstatus_id.name;
    }
    //if value is equale to  Not Active
    if (dataOb.supplierstatus_id.name == " Not Active") {
        //if value is equale to  Not Active it should background color is green and p-2   
        return "<p class ='p-2 bg-success fw-bold text-center'>" + dataOb.supplierstatus_id.name;
    }
    //if value is equale to Deleted
    if (dataOb.supplierstatus_id.name == "Deleted") {
        //if value is equale to Deleted it should background color is red and p-2   
        return "<p class ='p-2 bg-danger fw-bold text-center'>" + dataOb.supplierstatus_id.name;
    }
}

const addSelectedItem = () => {
    //selected value ekak thiyenam
    if (selectAllItem.value != "") {
        //get selected elements
        let selectedItems = JSON.parse(selectAllItem.value);
        //selected items push karanawa selectedItems variable ekata
        supplier.supplyItems.push(selectedItems);
        //load this dropdown again
        fillDropDown(selectSlectedItem, "", supplier.supplyItems, "itemfullname"); //name yanu item name. item table eke thiyena column name eka

        //allItems list eken remove karanawa selected Items
        //allItems map karanawa ema item walin eka item object ekak gannawa eya pass karanawa ema item eke id eka selected item eke id ekata samana wiya yuthuyi 
        let extIndex = allItems.map(item => item.id).indexOf(selectedItems.id);
        //if notequal -1 enam index is exsisted
        if (extIndex != -1) {
            //allItems list eken remove karanna oni. 1 yanu selected index eke sita eka element ekak remove karanna. so selected elemnet eka remove wei. 
            allItems.splice(extIndex, 1)
        }
        //load this dropdown again
        fillDropDown(selectAllItem, "", allItems, "itemfullname");
    }

}

const addAllItem = () => {
    //allItems wala thiyena items one by one read kirima
    for (const item of allItems) {
        supplier.supplyItems.push(item); //item push karanawa supplier.supplyItems walata
    }
    //load this dropdown again
    fillDropDown(selectSlectedItem, "", supplier.supplyItems, "itemfullname"); //itemfullname yanu item name. item table eke thiyena column name eka

    allItems = []; //allItems is empty. reason allItems eke siyalla selectedItems walata yanawa
    //load this dropdown again
    fillDropDown(selectAllItem, "", allItems, "itemfullname");

}

const removeSelectedItem = () => {
    //selected value ekak thiyenam
    if (selectSlectedItem.value != "") {
        //get selected elements
        let selectedItems = JSON.parse(selectSlectedItem.value);
        //push items to the allItems
        allItems.push(selectedItems);
        //load this dropdown again
        fillDropDown(selectAllItem, "", allItems, "itemfullname");

        //selectedItems list eken remove karanawa selected Items
        //supplier.supplyItems map karanawa ema item walin eka item object ekak gannawa eya pass karanawa ema item eke id eka selected item eke id ekata samana wiya yuthuyi 
        let extIndex = supplier.supplyItems.map(item => item.id).indexOf(selectedItems.id);
        //if notequal -1 enam index is exsisted
        if (extIndex != -1) {
            //supplier.supplyItems list eken remove karanna oni. 1 yanu selected index eke sita eka element ekak remove karanna. so selected elemnet eka remove wei. 
            supplier.supplyItems.splice(extIndex, 1)
        }
        //load this dropdown again
        fillDropDown(selectSlectedItem, "", supplier.supplyItems, "itemfullname"); //itemfullname yanu item name. item table eke thiyena column name eka

    }
    

}
const removeAllItem = () => {
    //supplier.supplyItems wala thiyena items one by one read kirima
    for (const item of supplier.supplyItems) {
        allItems.push(item); //item push karanawa allItems walata
        //load this dropdown again
        fillDropDown(selectAllItem, "", allItems, "itemfullname");
    }

    supplier.supplyItems = []; //supplier.supplyItems is empty. reason selectedItems eke siyalla allItems walata yanawa
    //load this dropdown again
    fillDropDown(selectSlectedItem, "", supplier.supplyItems, "itemfullname"); //itemfullname yanu item name. item table eke thiyena column name eka


}


// define function for edit supplier record
//  dataOb = represent this all value of relevent row
// index = identify which row is edited


//edit = form
// function define for supplier refill
const supplierEdit = (dataOb, index) => {
    console.log("Edit" , dataOb, index);
    //select karapu coloumns tika table ekata genawa. table eke edit button eka click karama ema record ekata adala siyaluma data form ekata fill wenna oni. emanisa queryak liyanawa.
    supplier = getServiceRequest("/supplier/getbyid?id=" + dataOb.id); //getbyid hadanna oni SupplierController.java wala @GetMapping lesa
    oldSupplier = getServiceRequest("/supplier/getbyid?id=" + dataOb.id);


    //set button visibility
    supplierButtonSubmit.style.visibility = "hidden";
    supplierButtonEdit.style.visibility = "visible";


    //supplier kenek supply nokarana items ganima
    allItems = getServiceRequest('item/listwithoutsupply?supplierid='+supplier.id); //ItemController.java wala mekata @GetMapping ekak liyanna
    //all items refill kirima
    fillDropDown(selectAllItem, "", allItems, "itemfullname"); 
    //selected Items refill kirima
    fillDropDown(selectSlectedItem, "", supplier.supplyItems, "itemfullname"); //itemfullname yanu item name. item table eke thiyena column name eka


    //direct set for text element
    textName.value = dataOb.name;
    //direct set for text element
    emailEmail.value = dataOb.email;
    textMobileNo.value = dataOb.mobileno;
    textBankName.value = dataOb.bankname;
    textBankBranchName.value = dataOb.bankbranchname;
    textBankAccountNo.value = dataOb.bankaccountnumber;
    textHolderName.value = dataOb.holdername;
    textBuisnessRegistrationNo.value = dataOb.buisnessregistrationno;
    textCreaditAmount.value = dataOb.creaditamount;
    textAriaseAmount.value = dataOb.ariaseamount;
    textareaAddress.value = dataOb.address

    

    // this is dynamic. so values have as object dueto 
    selectStatus.value = JSON.stringify(dataOb.supplierstatus_id);

    // these are optional dueto check 
    if (dataOb.landno == null) {
        textLandNo.value = "";
    } else {
        textLandNo.value = dataOb.landno;
    }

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
   // supplier = JSON.parse(JSON.stringify(dataOb));
    //oldSupplier = JSON.parse(JSON.stringify(dataOb));



    //  when edit button click in table after open collapse
    //  define element
    $("#supplierFormCollapse").collapse("show");

}

// define function for delete supplier record
//  dataOb = represent this all value of relevent row
// index = identify which row is deleted
const supplierDelete = (dataOb, index) => {       //pass dataOb and index from deleteFunction()
    console.log("Delete", dataOb, index);

    // errors not exisist
    // need to user confirmation
    let userConfirm = window.confirm("Are You Sure to delete Following Supplier..?" +
        // add details of employee
        "\n Supplier Name : " + dataOb.name +      //direect pass dataOb.
        "\n Supplier Email : " + dataOb.email +
        "\n Supplier Mobile : " + dataOb.mobileno +
        "\n Supplier Land : " + dataOb.landno +
        "\n Supplier Bank Name : " + dataOb.bankname +
        "\n Supplier Bank Branch Name : " + dataOb.bankbranchname +
        "\n Supplier Bank Account No : " + dataOb.bankaccountnumber +
        "\n Supplier Holder Name : " + dataOb.holdername +
        "\n Supplier Status : " + dataOb.supplierstatus_id.name +         //get displayed property
        "\n Supplier Buisness Registration No : " + dataOb.buisnessregistrationno +
        "\n Supplier Creadit Amount : " + dataOb.creaditamount +
        "\n Supplier Ariase Amount : " + dataOb.ariaseamount +
        "\n Supplier Address : " + dataOb.address 
        // "\n Supplier Note : " + dataOb.note

    );

    // whether check user confirm or not 
    if (userConfirm) {        //pass boolean
        // if user confirm == call post service for pass data object to backend
        //getHTTPServiceRequest() is defined in commonFunction
        let deleteResponse = getHTTPServiceRequest("/supplier/delete", "DELETE", dataOb); //url,method,data object   -- dataOb awe udin pass karala thiyenne dataOb nisa 
        // if data object passed to backend
        if (deleteResponse == "OK") {

            window.alert("Delete Successfully");
            // object save database
            //  only refresh table
            refreshSupplierTable();
            //  only refresh form
            refreshSupplierForm();
            //  when submit button click in form after close collapse
            $("#supplierFormCollapse").collapse("hide");

        } else {
            // if data object not pass to backend it hasn't problem
            window.alert("Failed to Submit \n" + deleteResponse);
        }

    }


}

// define function for view/print supplier record
//  dataOb = represent this all value of relevent row
// index = identify which row is viewed
const supplierView = (dataOb, index) => {
    console.log("View", dataOb, index);


    // option 2

    tdSupplierNo.innerText = dataOb.supplierno;
    tdSupplierName.innerText = dataOb.name;
    tdSupplierEmail.innerText = dataOb.email;
    tdSupplierMobile.innerText = dataOb.mobileno;
    tdSupplierBankName.innerText = dataOb.bankname;
    tdSupplierBankBranchName.innerText = dataOb.bankbranchname;
    tdSupplierBankAccountNo.innerText = dataOb.bankaccountnumber;
    tdSupplierHolderName.innerText = dataOb.holdername;
    tdSupplierCreaditAmount.innerText = dataOb.creaditamount;
    tdSupplierAriaseAmount.innerText = dataOb.ariaseamount;
    tdSupplierStatus.innerText = dataOb.supplierstatus_id.name;
    tdSupplierAddress.innerText = dataOb.address;


    // open model
    $("#supplierModalView").modal("show");


}

// define print function in modal
const buttonPrintRow = () => {

    // open a new tab from exisisting place
    let newWindow = window.open();
    //  change name in browser using js 
    let printView = "<head><title>Supplier Management</title><link rel='stylesheet' href='bootstrap-5.2.3-dist/css/bootstrap.min.css'></head>" + "<body>" + supplierTableView.outerHTML + "</body>";
    newWindow.document.write(printView);

    // display print table 1500ms of time
    setInterval(() => {          //arrow function
        //   after 1500ms
        //   stop
        newWindow.stop();
        // print
        newWindow.print();
        // close  == when click cancel button auto redirect employee table
        newWindow.close();

    }, 1500)


}

// function define
const checkFormError = () => {
    // need to check all required properties
    let errors = "";

    if (supplier.name == null) {
        errors = errors + "Please Enter Name ...! \n";
    }
    if (supplier.email == null) {
        errors = errors + "Please Select Email ...! \n";
    }
    if (supplier.mobileno == null) {
        errors = errors + "Please Enter Mobile No ...! \n";
    }
    if (supplier.supplyItems.length == 0) {
        errors = errors + "Please Select Items ...! \n";
    }
    if (supplier.bankname == null) {  //supplier bankname null nam, exisiting errors thiyenawanam concate karanawa string new line ekak daala errors kiyana variable ekata assigin karanawa.
        errors = errors + "Please Select Civil Status ...! \n";
    }
    if (supplier.bankbranchname == null) {
        errors = errors + "Please Enter Bank Branch Name ...! \n";
    }
    if (supplier.bankaccountnumber == null) {
        errors = errors + "Please Enter Bank Account Number ...! \n";
    }
    if (supplier.holdername == null) {
        errors = errors + "Please Enter Holder Name ...! \n";
    }
    // status is object dueto set direct property 
    if (supplier.supplierstatus_id == null) {
        errors = errors + "Please Select Status ...! \n";
    }
    if (supplier.creaditamount == null) {
        errors = errors + "Please Enter Creadit Amount ...! \n";
    }
    if (supplier.ariaseamount == null) {
        errors = errors + "Please Enter Ariase Amount ...! \n";
    }
    if (supplier.supplyItems.length == 0) {
        errors = errors + "Please Select Items...! \n";
    }


    return errors; //errors thiyenawanam errors return karanawa. errors nathnam string return karanawa   302  let errors = "";
}

// supplier form submit event function
const buttonSupplierSubmit = () => {
    console.log(supplier); //supplier is object in frontend  

    // check form error for required element
    //  return error here
    let errors = checkFormError();
    if (errors == "") {
        // errors not exisist
        // need to user confirmation
        let userConfirm = window.confirm("Are You Sure to add Following Supplier..?" +
            // add details of supplier
            "\n Supplier Name : " + supplier.name +
            "\n Supplier Email : " + supplier.email +
            "\n Supplier Mobile : " + supplier.mobileno +
            "\n Supplier Bank Name : " + supplier.bankname +
            "\n Supplier Bank Branch Name : " + supplier.bankbranchname +
            "\n Supplier Bank Account No : " + supplier.bankaccountnumber +
            "\n Supplier Holder Name: " + supplier.holdername +
            "\n Supplier Status : " + supplier.supplierstatus_id.name +        //get displayed property
            "\n Supplier Creadit Amount : " + supplier.creaditamount +
            "\n Supplier Ariase Amount : " + supplier.ariaseamount +
            "\n Supplier Address : " + supplier.address

        );

        // whether check user confirm or not 
        if (userConfirm) {        //pass boolean
            // if user confirm == call post service for pass data object to backend
            //getHTTPServiceRequest() is defined in commonFunction
            let postResponse = getHTTPServiceRequest("/supplier/insert", "POST", supplier); //url,method,data object
            // if data object passed to backend
            if (postResponse == "OK") {
                window.alert("Save Successfully");
                // object save database
                //  only refresh table
                refreshSupplierTable();
                //  only refresh form
                refreshSupplierForm();
                //  when submit button click in form after close collapse
                $("#supplierFormCollapse").collapse("hide");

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

    // check present supplier and oldSupplier
    if (supplier != null && oldSupplier != null) {
        // there are two elements have to check updates (comparisson of old and new)
        if (supplier.name != oldSupplier.name) {
            updates = updates + "Name is changed..! " + oldSupplier.name + " into " + supplier.name + "\n";
        }
        if (supplier.email != oldSupplier.email) {
            updates = updates + "Email is changed..! " + oldSupplier.email + " into " + supplier.email + "\n";
        }
        if (supplier.mobileno != oldSupplier.mobileno) {
            updates = updates + "Mobile is changed..! " + oldSupplier.mobileno + " into " + supplier.mobileno + "\n";
        }
        if (supplier.landno != oldSupplier.landno) {
            updates = updates + "Land is changed..! " + oldSupplier.landno + " into " + supplier.landno + "\n";
        }
        if (supplier.bankname != oldSupplier.bankname) {
            updates = updates + "Bank Name is changed..! " + oldSupplier.bankname + " into " + supplier.bankname + "\n";
        }
        if (supplier.bankbranchname != oldSupplier.bankbranchname) {
            updates = updates + "Bank Branch Name is changed..! " + oldSupplier.bankbranchname + " into " + supplier.bankbranchname + "\n";
        }
        if (supplier.bankaccountnumber != oldSupplier.bankaccountnumber) {
            updates = updates + "Bank Account Number is changed..! " + oldSupplier.bankaccountnumber + " into " + supplier.bankaccountnumber + "\n";
        }
        if (supplier.holdername != oldSupplier.holdername) {
            updates = updates + "Holder Name is changed..! " + oldSupplier.holdername + " into " + supplier.holdername + "\n";
        }
        if (supplier.supplierstatus_id.name != oldSupplier.supplierstatus_id.name) {
            updates = updates + "Status is changed..! " + oldSupplier.supplierstatus_id.name + " into " + supplier.supplierstatus_id.name + "\n";
        }
        if (supplier.creaditamount != oldSupplier.creaditamount) {
            updates = updates + "Creadit Amount is changed..! " + oldSupplier.creaditamount + " into " + supplier.creaditamount + "\n";
        }
        if (supplier.ariaseamount != oldSupplier.ariaseamount) {
            updates = updates + "Ariase Amount is changed..! " + oldSupplier.ariaseamount + " into " + supplier.ariaseamount + "\n";
        }
        if (supplier.address != oldSupplier.address) {
            updates = updates + "Address is changed..! " + oldSupplier.address + " into " + supplier.address + "\n";
        }
        // if (supplier.note != oldSupplier.note) {
        //     updates = updates + "Note is changed..! " + oldSupplier.note + " into " + supplier.note + "\n";
        // }

    }


    return updates;
}

// supplier form update event function
const buttonSupplierEdit = () => {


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
                let putResponse = getHTTPServiceRequest("/supplier/update", "PUT", supplier); //url,method,data object;
                // if data object passed to backend
                if (putResponse == "OK") {
                    window.alert("Update Successfully......!")
                    refreshSupplierForm();
                    //  when submit button click in form after close collapse
                    $("#supplierFormCollapse").collapse("hide");

                    refreshSupplierTable();
                }
            } else {
                window.alert("Failed to Update......!" + putResponse);
            }
        }
    } else {
        window.alert("Form has following error \n" + errors);
    }
}


// we create Object. it is supplier so assign dataOb to supplier  (end of supplierEdit)



