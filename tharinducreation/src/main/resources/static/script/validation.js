textFullName.addEventListener("keyup", () => {
    // get full Name id' value and it assign variable  
    const fullNameValue = textFullName.value;
    // if check fullNameValue whether empty or not 
    if (fullNameValue != "") {
        //  check validation
        // create object and it assign pattern it check validation of fullNameValue
        if (new RegExp(("^([A-Z][a-z]{1,20}[ ])+([a-z]{2}[ ])?([A-Z][a-z]{1,20})$")).test(fullNameValue)) {
            // valid fullNameValue
            //  if value is valid and create property and value set to property within object
            employee.fullname = fullNameValue;
            textFullName.style.border = "3px dashed green";

            //dueto fullname valid, generate calling name  
            let fullNameParts = textFullName.value.split(" ");  //" " get name parts
            // clear existing data
            datalistCallingName.innerHTML = "";
            // auto select second name part
            textCallingName.value = fullNameParts[1];
            // auto select calling name, so valid
            textCallingName.style.border = "3px dashed green";

            // valid callingNameValue
            //  if value is valid and create property and value set to property within object
            employee.callingname = textCallingName.value;

            // due to datalist
            fullNameParts.forEach(element => {
                // create option tag
                let option = document.createElement("option");
                option.value = element;
                // length of element greater than two. then display value
                if (element.length > 2) {
                    //  child append to parent
                    datalistCallingName.appendChild(option);
                }



            });



        } else {
            // invalid fullNameValue
            textFullName.style.border = "3px dashed red";
            //  if value is invalid and create property and value set as null to property within object
            employee.fullname = null;

        }
    } else {
        //  value is empty
        // invalid fullNameValue
        textFullName.style.border = "3px dashed red";
        //  if value is invalid and create property and value set as null to property within object
        employee.fullname = null;

    }




});

const callingNameValidator = (callingnameElement) => {
    // take element's value and it assign variable 
    const callingNameValue = callingnameElement.value;
    // get full Name id' value and it assign variable  
    const fullNameValue = textFullName.value;
    // calling name parts should part of fullname  
    let fullNameParts = fullNameValue.split(" ");  //" " get name parts

    if (callingNameValue != "") {
        // fullNameParts is array. get one fullNamePart in array of fullNameParts. and return fullNamePart after check equal with fullNamePart and callingNameValue. if equal relevent index is return
        let extIndex = fullNameParts.map(fullNamePart => fullNamePart).indexOf(callingNameValue);
        // if it is exisist -- valid calling name
        if (extIndex != -1) {
            callingnameElement.style.border = "3px dashed green";
            //  if value is valid and create property and value set to property within object

        }
        // if it is not exisist -- invalid calling name
        else {
            callingnameElement.style.border = "3px dashed red";
            //  if value is invalid and create property and value set as null to property within object
            employee.callingname = null;
        }
    } else {

        //if value is empty, invalid calling name
        callingnameElement.style.border = "3px dashed red";
        //  if value is invalid and create property and value set as null to property within object
        employee.callingname = null;
    }


}

// Function to validate the NIC and extract relevant information
const nicValidator = (nicElement) => {
    const nicValue = nicElement.value;   // Get the NIC number entered by the user
    if (nicValue != "") {   // Ensure NIC is not empty
        // Regular Expression to validate NIC (Old: 9 digits + V/X, New: 12 digits)
        if (new RegExp("(^([6789][0-9]{8}[VvXx])|(([1][9][6789][0-9]{9})|(([2][0][0][0-6])[0-9]{8}))$)").test(nicValue)) {
            // valid nic
            nicElement.style.border = "3px dashed green";   // If NIC is valid, set a green dashed border
            //  if value is valid and create property and value set to property within object
            employee.nic = nicValue;   // Store valid NIC in the employee object


            //generate gender and dob
            let birthYear, birthDate;
            if (nicValue.length == 10) {  // Old NIC format (e.g., 931234567V)
                birthYear = "19" + nicValue.substring(0, 2);
                birthDate = nicValue.substring(2, 5);
            } else {
                birthYear = nicValue.substring(0, 4);
                birthDate = nicValue.substring(4, 7);
            }
            console.log(birthYear, birthDate);

            //generate gender
            if (parseInt(birthDate) > 500) {
                console.log("Female");
                employee.gender = "Female";
                birthDate = parseInt(birthDate) - 500;
                radioFemale.checked = true;
            } else {
                console.log("Male");
                employee.gender = "Male";
                radioMale.checked = true;
            }

            //generate birthday
            let birthDateOb = new Date(birthDate + "-01-01");
            birthDateOb.setDate(parseInt(birthDate));

            if (parseFloat(birthYear) % 4 != 0 && parseInt(birthDate) > 60) {
                birthDateOb.setDate(birthDateOb.getDate() - 1);
            }

            let month = birthDateOb.getMonth() + 1;
            let date = birthDateOb.getDate();
            if (month < 10) {
                month = "0" + month;
            }
            if (date < 10) {
                date = "0" + date;
            }
            dateDate.value = birthYear + "-" + month + "-" + date;
            employee.dob = dateDate.value;
            dateDate.style.border = "3px dashed green";

        } else {
            // invalid nic
            nicElement.style.border = "3px dashed red";

            //  if value is invalid and create property and value set to property within object

            // Reset values in the employee object
            employee.nic = null;
            employee.dob = null;
        }
    }



}
