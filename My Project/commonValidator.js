// validate common

// define function for dynamic
//element = this (catch froentend element ,object = employee, property = name of property )   
// object,property are string 
const textValidator = (element, pattern, object, property) => {
    const elementValue = element.value;
    // take value of dynamic == string convert to js object. So, take object in window
    const ob = window[object];
    const regExp = new RegExp(pattern);

    if (elementValue != "") {
        if (regExp.test(elementValue)) {
            element.style.border = "3px dashed green";
            // pass element value from staticvalidator. it is string dueto don't convert to js object
            ob[property] = elementValue;

        } else {
            element.style.border = "3px dashed red";
            // if value is invalid
            ob[property] = null;
        }
    } else {
        if (element.required) {
            element.style.border = "3px dashed red";
            // if value is required
            ob[property] = null;

        } else {
            element.style.border = "1px solid #ced4da;";
            // if value is empty and not required
            ob[property] = "";
        }
    }
}


// define function for date
// define function for dynamic
//element = this (catch froentend element ,object = employee, property = name of property )   
// object,property are string 
const dateValidator = (element, object, property) => {
    const elementValue = element.value;
    // take value of dynamic == string convert to js object. So, take object in window
    const ob = window[object];

    if (elementValue != "") {
        element.style.border = "3px dashed green";
        // pass element value from staticvalidator. it is string dueto don't convert to js object
        ob[property] = elementValue;
    } else {
        element.style.border = "3px dashed red";
        // if value is invalid
        ob[property] = null;
    }


}

// define function for static
//element = this (catch froentend element ,object = employee, property = name of property )    
// object,property are string
const staticValidator = (element, object, property) => {
    const elementValue = element.value;
    // take value of dynamic == string convert to js object. So, take object in window
    const ob = window[object];

    if (elementValue != "") {
        element.style.border = "3px dashed green";
        // pass element value from staticvalidator. it is string dueto don't convert to js object
        ob[property] = elementValue;

    } else {
        element.style.border = "3px dashed red";
        // if value is invalid
        ob[property] = null;
    }

}


// define function for dynamic
//element = this (catch froentend element ,object = employee, property = name of property )   
// object,property are string


const dynamicValidator = (element, object, property) => {
    const elementValue = element.value;
    // take value of dynamic == string convert to js object. So, take object in window
    const ob = window[object];
    if (elementValue != "") {
        element.style.border = "3px dashed green";
        // if value has
        // property is string dueto use as array. pass json reason is because this is a dyanamic dropdown
        ob[property] = JSON.parse(elementValue);
    } else {
        element.style.border = "3px dashed red";
        // if value is invalid
        ob[property] = null;

    }

}



