// after browser refresh, just table is refresh

// after submit, just only table area is refresh
// after update, just only table area is refresh
// after delete, just only table area is refresh

// browser load event
// dueto use window event, we can link js file head or body 
window.addEventListener("load", () => {
    // console.log("browser load Event");

    refreshEditUserProfileForm();

});

const passwordValidator = () => {
    if (passwordNewPassword.value === rePasswordPassword.value) { //compare the new ane re enter password
        lgUser.newpassword = passwordNewPassword.value;
        rePasswordPassword.style.border = "3px dashed green";
    } else {
        lgUser.newpassword = null;
        rePasswordPassword.style.border = "3px dashed red";
    }
}

// refresh form
const refreshEditUserProfileForm = () => {


    //form eka submit karata passe photo eka clean wiya yuthui
    imgUserPhotoPreview.src = "images/glass glue.jpg";

    // remove js validation colour
    setDefualt([textUserName, passwordOldPassword, passwordNewPassword, rePasswordPassword, emailEmail]);

    lgUser = getServiceRequest("/loggedUserDetails");
    oldLgUser = getServiceRequest("/loggedUserDetails");

    //reset the photo
    //photo eka optional nisa if else baluwe
    if (lgUser.user_photo != null) {  //user photo eka null nowenam
        imgUserPhotoPreview.src = atob(lgUser.user_photo);  //atob use karala photo eka reset kirima
    } else {
        imgUserPhotoPreview.src = "images/glass glue.jpg"; //user photo eka null wenam (photo ekak nathnam) - default photo ekak set karanawa
    }

    //direct set for text element
    textUserName.value = lgUser.username;
    emailEmail.value = lgUser.email;

}




// function define
const checkChangers = () => {
    // need to check all required properties
    let changers = "";

    if (lgUser.user_photo != null && oldLgUser.user_photo) {
        changers = changers + "User Photo is changed ...! \n";
    }
    if (lgUser.username != null && oldLgUser.username) {
        changers = changers + "User Name is changed ...! \n";
    }
    if (lgUser.oldpassword != null && oldLgUser.newpassword) {
        changers = changers + "Password is changed ...! \n";
    }
    if (lgUser.email != null && oldLgUser.email) {
        changers = changers + "Email is changed ...! \n";
    }

    return changers;
}

// edituserprofileform form submit event function
const buttonUserProfileSubmit = () => {
    console.log(lgUser); //lguser is object in frontend

    // check form error for required element
    //  return error here
    let changers = checkChangers();
    if (changers != "") {
        // changers not exisist
        // need to user confirmation
        let userConfirm = window.confirm("Are You Sure to add Following Changes ...?");
        // add details of user profile

        // whether check user confirm or not 
        if (userConfirm) {        //pass boolean
            // if user confirm == call post service for pass data object to backend
            //getHTTPServiceRequest() is defined in commonFunction
            let postResponse = getHTTPServiceRequest("/changeuserdetails/insert", "POST", lgUser); //url,method,data object
            // if data object passed to backend
            if (postResponse == "OK") {
                window.alert("Change Settings Successfully");
                // object save database
                //logout the system, then redirect login page
                window.location.replace("/logout");

            } else {
                // if data object not pass to backend it hasn't problem
                window.alert("Failed to Submit \n" + postResponse);
            }

        }

    } else {
        window.alert("Form has following Changes \n" + errors);

    }


}










