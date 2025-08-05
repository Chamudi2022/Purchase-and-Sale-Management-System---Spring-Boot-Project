// define function for fill data into dropdown(elementId , dispalymessage , datalistname , displaypropertyname)

const fillDropDown = (parentId, message, datalist, property) => {
    // clear exisisting content
    parentId.innerHTML = "";

    //add default option and it assign optioMg variable    
    let optionMg = document.createElement("option");
    // set the message as placeholder between option tag
    optionMg.innerText = message;
    // user can't select the message 
    optionMg.selected = "selected";
    // this messge isn't use to user
    optionMg.disabled = "disabled";
    // adding child to parent
    parentId.appendChild(optionMg);


    // loops iterative for each object in the datalist
    datalist.forEach(dataOb => {
        //creates the new drop down option
        let option = document.createElement("option");
        // convert the object into the string and it set as option's value
        option.value = JSON.stringify(dataOb);
        // set the a visible text as a option. It propery takes from object
        option.innerHTML = dataOb[property];
        // adding child to parent
        parentId.appendChild(option);

    });
}


// function define for remove js validation colour
const setDefualt = (elements)=>{
       elements.forEach(element => {
        element.style.border = "1px solid #ced4da";
       });
}