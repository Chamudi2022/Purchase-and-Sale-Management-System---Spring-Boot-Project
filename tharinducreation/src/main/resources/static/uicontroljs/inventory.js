// after browser refresh, just table is refresh

// after submit, just only table area is refresh
// after update, just only table area is refresh
// after delete, just only table area is refresh

// browser load event
// dueto use window event, we can link js file head or body 
window.addEventListener("load", () => {
    // console.log("browser load Event");

  
    refreshInventoryTable();
    

});



// refresh table area
// create a function dueto refresh table area submit,update,delete 

const refreshInventoryTable = () => {

    //taking data to inventory --  function is defined under commonFunction     
    let inventories = getServiceRequest('/inventory/alldata');;
    // reciving data from db to frontend


    // data types
    // string  = string / date / number
    // function = object / array / boolean
    let columnList = [
       { columnName: getItemName, dataType: "function" },   // function name use for columnName. item_id is object. so dataType is function
        { columnName: "total_qty", dataType: "decimal" },
        { columnName: "available_qrt", dataType: "decimal" },
      
    ];


   
    fillDataIntoTableThree(tableInventoryBody, inventories, columnList,false); //these last three should define
    // buttonvisibility default value is true. if not need to visible I can add false before end of paranthase


    // fillDataIntoTableThree(tableCustomerBody, customer, columnList,true);

    // this option use after fill data into table
    //identify table in jQuery and call function of DataTable 
    $('#tableInventory').DataTable();

}






     const getItemName = (dataOb, index) => {
    return dataOb.item_id.itemfullname;
}
    






   


















