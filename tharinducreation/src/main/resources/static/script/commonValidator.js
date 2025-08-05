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

//item tag eka athule select element eka hide wela thiyenne. emanisa validation pahatha widiyata karanawa
const dynamicValidatorSelect2 = (element, object, property) => {
    const elementValue = element.value;
    // take value of dynamic == string convert to js object. So, take object in window
    const ob = window[object];
    if (elementValue != "") {
        element.parentNode.children[2].children[0].children[0].style.border = "3px dashed green";
        // if value has
        // property is string dueto use as array. pass json reason is because this is a dyanamic dropdown
        ob[property] = JSON.parse(elementValue);
    } else {
        element.parentNode.children[2].children[0].children[0].style.border = "3px dashed red";
        // if value is invalid
        ob[property] = null;

    }

}

const fileValidator = (fileElement, object, property, previewElement) => {
    if (fileElement.value != "") {  //file element eke value ekak thiyenwa,
        console.log(fileElement.files);
        //fileElement eken files illa ganima
        let file = fileElement.files[0]  //file array eke 0 index eka awashayi
        //create fileReader object
        let fileReader = new FileReader(); //fileElement eken gaththa file eka FileReader ekata pass kara
        fileReader.onload = (e) => {     //fileReader eke onload event eka haraha, anonymus function ekak pass karala eyata pass karanawa file object eka
           previewElement.src = e.target.result; //previewElement eke source eka lesa file object eke target eke thiyena result eka pass karanawa
           //result eke thiyena image eka db ekata pass karanna puluwan
           window[object][property] = btoa(e.target.result);  //wimdow eke objcet eka ha ehi properta illagannawa. e.target.result meya convert karanawa btoa function eken
        }                   
        //object eke propertyata data pass kirima then file eka read karanna wenawa.
        //data read karanna oni url ekak lesa,meyata pass karanna oni fileElement eke thiyena file eka
        fileReader.readAsDataURL(file);
    }



}



