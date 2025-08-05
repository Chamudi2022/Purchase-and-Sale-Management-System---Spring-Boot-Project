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
    formSupplier.reset();

    // remove js validation colour
    setDefualt([textName,emailEmail,textMobileNo,textLandNo,selectMetarialList,textBankName,textBankBranchName,textBankAccountNo,textHolderName,textareaAddress,textareaNote]);

    //set button visibility
    supplierButtonSubmit.style.visibility = "visible";
    supplierButtonEdit.style.visibility = "hidden";

   
    //taking data to supplierStatuses --  function is defined under commonFunction    
    const supplierStatuses = getServiceRequest('supplierstatuses/alldata'); 
    // reciving data from db to frontend

    const allItems =  getServiceRequest('item/alldata'); 

    fillDropDown(selectStatus, "Select Supplier Status", supplierStatuses , "name");
    selectStatus.value = JSON.stringify(supplierStatuses[0]); //o index eka automatically select wiima. //selected value eka ganne string walin. emanisa JSON.stringify kare. value is binded to object reason array list eken value eka gattha nisa
    supplier.supplierstatus_id = JSON.parse(selectStatus.value);
    fillDropDown(selectAllItem,"", allItems , "name");
    fillDropDown(selectSlectedItem, "",  supplier.supplyItems , "name"); //name yanu item name. item table eke thiyena column name eka
}


const addSelectedItem = () => {
         
}
const addAllItem = () => {

}
const removeSelectedItem = () => {

}
const removeAllItem = () => {

}

