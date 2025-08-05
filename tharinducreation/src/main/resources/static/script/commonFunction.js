// define function for fill data into dropdown(elementId , dispalymessage , datalistname , displaypropertyname)

const fillDropDown = (parentId, message, datalist, property) => {
    // clear exisisting content
    parentId.innerHTML = "";

    if (message != "") {
        //add default option and it assign optioMg variable    
        let optionMg = document.createElement("option");
        optionMg.value = "";
        // set the message as placeholder between option tag
        optionMg.innerText = message;
        // user can't select the message 
        optionMg.selected = "selected";
        // this messge isn't use to user
        optionMg.disabled = "disabled";
        // adding child to parent
        parentId.appendChild(optionMg);

    }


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

// define function for fill data into dropdown(elementId , dispalymessage , datalistname , displaypropertyname)

const fillDropDownTwo = (parentId, message, datalist, propertyOne, propertyTwo , selectedValue) => {
    // clear exisisting content
    parentId.innerHTML = "";

    if (message != "") {
        //add default option and it assign optioMg variable    
        let optionMg = document.createElement("option");
        optionMg.value = "";
        // set the message as placeholder between option tag
        optionMg.innerText = message;
        // user can't select the message 
        optionMg.selected = "selected";
        // this messge isn't use to user
        optionMg.disabled = "disabled";
        // adding child to parent
        parentId.appendChild(optionMg);

    }


    // loops iterative for each object in the datalist
    datalist.forEach(dataOb => {
        //creates the new drop down option
        let option = document.createElement("option");
        // convert the object into the string and it set as option's value
        if (selectedValue == dataOb[propertyOne]) {
               option.selected = "selected";
        }
        option.value = JSON.stringify(dataOb);
        // set the a visible text as a option. It properyOne and properyTwo takes from object
        option.innerHTML = dataOb[propertyOne] + " " + dataOb[propertyTwo];
        // adding child to parent
        parentId.appendChild(option);

    });
}


// define function for remove js validation colour
const setDefualt = (elements) => {
    elements.forEach(element => {
        element.style.border = "1px solid #ced4da";
    });
}

//some data come to frontend from backend. so I used Ajax to connect backened and frontend.


// define function for get service request. data are sent via url 
const getServiceRequest = (url) => {
    let getServiceResponse = [];   //store this array, come data from backend 

    $.ajax({
        url: url, //the url to which the request is sent
        type: 'GET', //the HTTP method to use for the request(GET,POST, etc..)
        contentType: 'json', //datatype of received data
        async: false,  //waiting until received data
        success: function (response) {
            //code to execute if the request succeeds
            console.log('Success:', response);
            getServiceResponse = response;  //this success response is assign to created array
        },

        error: function (xhr, status, error) {
            //code to execute if the request fails so, data hasn't array of getServiceResponse
            console.log('Error:', url, error);      //error come what is url?  - error eka enne mona url ekenda?
        }

    });

    return getServiceResponse;
}



// define function for POST , PUT , DELETE (HTTP lesa dagaththe me 3tama common wiimata) service request. data are sent via url 
const getHTTPServiceRequest = (url, method, data) => {   //method --  POST , PUT , DELETE     data - data pass to the backend

    let getServiceResponse = [];   //store this array, come data from backend 
    //sucess unoth adala data samaga array eka pass wenne.
    //errors unoth empty array eka pass wennae.

    $.ajax({
        url: url, //the url to which the request is sent
        type: method, //the HTTP method to use for the request(POST,PUT,DELETE)
        contentType: 'application/json', //datatype of received data   //application/json lesa change kare form eke data ena nisa //json is independent language json format eken hadanne
        data: JSON.stringify(data),  //data pass to backend by json
        async: false,  //waiting until received data
        success: function (response) {
            //code to execute if the request succeeds
            console.log('Success:', response);
            getServiceResponse = response;  //this success response is assign to created array
            //success unoth response ekata catch karagannawa.(backend eken enne)
        },

        //parameters 3na automatically call we.
        error: function (xhr, status, error) {
            //code to execute if the request fails so, data hasn't array of getServiceResponse
            console.log('Error:', url, error);      //error come what is url?  - error eka enne mona url ekenda?
        }

    });

    return getServiceResponse;
}