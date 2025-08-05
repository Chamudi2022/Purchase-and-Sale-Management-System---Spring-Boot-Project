package lk.tharinducreation.controller;

import org.springframework.web.bind.annotation.RestController;
import org.springframework.web.servlet.ModelAndView;

import lk.tharinducreation.dao.PrivilageModuleDao;
import lk.tharinducreation.dao.RoleDao;
import lk.tharinducreation.dao.UserDao;
import lk.tharinducreation.entity.ChangeUser;
import lk.tharinducreation.entity.Role;
import lk.tharinducreation.entity.User;

import java.time.LocalDateTime;
import java.util.ArrayList;
import java.util.HashSet;
import java.util.List;
import java.util.Set;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.security.core.Authentication;
import org.springframework.security.core.context.SecurityContextHolder;
import org.springframework.security.crypto.bcrypt.BCryptPasswordEncoder;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;

// due to run mappping  -- implement karana mapping siyalla servelet container ekata add we
@RestController // need to run mappings

public class LoginController {

  // creating an instance UserDao reason --> returning data using dao.

  // but dao is a interface. so can't implement instance. can implement an
  // instance @Autowired

  // creating an instance UserDao reason --> returning data using dao.

  @Autowired // generate instance
  private UserDao userDao;

  @Autowired // generate instance
  private PrivilageModuleDao privilageModuleDao;


  @Autowired // generate instance
  private BCryptPasswordEncoder bCryptPasswordEncoder; // can get instance here - reason: created method of
                                                       // BCryptPasswordEncoder in configuration.java and it converted
                                                       // to bean
  // password should be encrypted. so need to create decrypt instance

  @Autowired // generate instance
  private RoleDao roleDao; // to set roles following

  // request mapping for load employee UI [url ---> /login]
  @RequestMapping(value = "/login")
  // mapping function
  // ModelAndView ----- return html

  public ModelAndView loadLoginUI() {
    // ModelAndView is a return type. so, creating function

    // create instance ModelAndView
    ModelAndView loginUI = new ModelAndView();

    // add UI
    loginUI.setViewName("login.html");
    loginUI.addObject("title", "Tharindu Creation : Login Management"); // pass the tiltle from backend to frontend
    return loginUI;
  }

  // request mapping for load dashboard UI [url ---> /dashboard]
  @RequestMapping(value = "/dashboard")
  // mapping function
  // ModelAndView ----- return html

  public ModelAndView loadDashboardUI() {
    // ModelAndView is a return type. so, creating function

    // carraying a authentication object using SecurityContextHolder , requesting
    // the context using getContext(), meet authentication object using
    // getAuthentication()
    // security details write in security file. this details are added to
    // SecurityContextHolder
    Authentication auth = SecurityContextHolder.getContext().getAuthentication();
    // near auth -- all details of logged user

    // log unu user ge user object eka
    User logedUser = userDao.getByUsername(auth.getName()); // authentication object eken user ge name eka gannawa

    // create instance ModelAndView
    ModelAndView dashboardUI = new ModelAndView();

    // add UI
    dashboardUI.setViewName("dashboard.html");
    dashboardUI.addObject("loggedusername", auth.getName()); // name of the data model , value --- getting name of the
                                                             // logged user.
    dashboardUI.addObject("loggeduserphoto", logedUser.getUser_photo()); // photo of the data model , value --- getting
                                                                         // photo of the logged user.
    dashboardUI.addObject("title", "Tharindu Creation : Dashboard Management"); // pass the tiltle from backend to
                                                                                // frontend
    return dashboardUI;
  }

  // request mapping for load errorpage UI [url ---> /errorpage]
  @RequestMapping(value = "/errorpage")
  // mapping function
  // ModelAndView ----- return html

  public ModelAndView loadErrorpageUI() {
    // ModelAndView is a return type. so, creating function

    // create instance ModelAndView
    ModelAndView errorpageUI = new ModelAndView();

    // add UI
    errorpageUI.setViewName("errorpage.html");
    return errorpageUI;
  }

  // request mapping for load createadmin UI [url ---> /createadmin this url is
  // used for putpose of testing]
  @RequestMapping(value = "/createadmin")
  // mapping function
  // ModelAndView ----- return html

  public ModelAndView loadCreateAdminUI() {
    // ModelAndView is a return type. so, creating function

    // check whether admin has indn before create admin's user account
    User extAdminUser = userDao.getByUsername("Admin");
    if (extAdminUser == null) { // hasn't admin
      // create Admin
      User adminUser = new User(); // call empty constructor
      adminUser.setUsername("Admin");
      adminUser.setEmail("Admin@gmail.com");
      adminUser.setStatus(true);
      adminUser.setAdded_datetime(LocalDateTime.now());
      adminUser.setAdded_user(1);
      adminUser.setPassword(bCryptPasswordEncoder.encode("12345")); // password should be encrypted. so need to create
                                                                    // decrypt instance
      // encode kare one way nisa

      // create role set <entity Role>
      // set is created by HashSet
      Set<Role> roles = new HashSet<>();
      // A Role object request from RoleDao
      Role adminRole = roleDao.getReferenceById(1); // admin id is 1 in db
      // object of adminRole set to roles
      roles.add(adminRole);

      // create RoleDao above before add roles here
      adminUser.setRoles(roles);
      // save adminUser
      userDao.save(adminUser);

    }

    // create instance ModelAndView
    ModelAndView loginUI = new ModelAndView();

    // add UI
    loginUI.setViewName("login.html");
    return loginUI;

  }

  // request mapping for load dashboard UI [url ---> /edituserprofile]
  @RequestMapping(value = "/edituserprofile")
  // mapping function
  // ModelAndView ----- return html

  public ModelAndView loadEditUserProfileUI() {
    // ModelAndView is a return type. so, creating function

    // carraying a authentication object using SecurityContextHolder , requesting
    // the context using getContext(), meet authentication object using
    // getAuthentication()
    // security details write in security file. this details are added to
    // SecurityContextHolder
    Authentication auth = SecurityContextHolder.getContext().getAuthentication();
    // near auth -- all details of logged user

    // log unu user ge user object eka
    User logedUser = userDao.getByUsername(auth.getName()); // authentication object eken user ge name eka gannawa

    // create instance ModelAndView
    ModelAndView editUserProfileUI = new ModelAndView();

    // add UI
    editUserProfileUI.setViewName("edituserprofile.html");
    editUserProfileUI.addObject("loggedusername", auth.getName()); // name of the data model , value --- getting name of
                                                                   // the
    // logged user.
    editUserProfileUI.addObject("loggeduserphoto", logedUser.getUser_photo()); // photo of the data model , value ---
                                                                               // getting
    // photo of the logged user.
    editUserProfileUI.addObject("title", "Tharindu Creation : Edit User Profile"); // pass the tiltle from backend to
    // frontend
    return editUserProfileUI;
  }

  // log unu kenage details genwaganima
  // request mapping for load loggedUserDetails UI [url ---> /loggedUserDetails]
  @RequestMapping(value = "/loggedUserDetails")
  // mapping function
  // ChangeUser ----- return html

  public ChangeUser getLoggedUserDetails() {
    // ChangeUser is a return type. so, creating function

    // carraying a authentication object using SecurityContextHolder , requesting
    // the context using getContext(), meet authentication object using
    // getAuthentication()
    // security details write in security file. this details are added to
    // SecurityContextHolder
    Authentication auth = SecurityContextHolder.getContext().getAuthentication();
    // near auth -- all details of logged user

    // log unu user ge user object eka
    User logedUser = userDao.getByUsername(auth.getName()); // authentication object eken user ge name eka gannawa

    // create changeUser object
    ChangeUser changeUser = new ChangeUser();
    changeUser.setUsername(logedUser.getUsername()); // loged usergen username eka aragena e username eka changeUser
                                                     // object ekata set karanawa
    changeUser.setOldusername(logedUser.getUsername());
    changeUser.setEmail(logedUser.getEmail());
    changeUser.setUser_photo(logedUser.getUser_photo());
    return changeUser;
  }

  // log unu kenage details genwaganima
  // request mapping for load loggedUserDetails UI [url --->
  // /changeuserdetails/insert]
  @PostMapping(value = "/changeuserdetails/insert")
  // mapping function
  // ChangeUser ----- return html

  public String insertLoggedUserDetails(@RequestBody ChangeUser changeUser) {
    // String is a return type. so, creating function

    // An username is sent from the frontend. But the db doesn't have that id
    User extUser = userDao.getByUsername(changeUser.getOldusername()); // getByUsername should be defined under
    // UserDao
    // this record has been saved in db

    // exsisting user kenek naha
    if (extUser == null) {
      return "Change Settings Not Completed : User isn't exist...!";
    }

    // duplicate check
    // change karala ewapu username eka exsist weda balima
    User extUserByUserName = userDao.getByUsername(changeUser.getUsername());
    // this record has been saved in db
    // me user danatamath db eke innawada saha exsisting kena nemeida balanawa
    if (extUserByUserName != null && extUser.getId() != extUserByUserName.getId()) {
      return "Change Settings Not Completed : User Name already exist...!";
    }

     // change karala ewapu email eka exsist weda balima
    User extUserByEmail = userDao.getByEmail(changeUser.getEmail());
    // this record has been saved in db
    // me email danatamath db eke thiyenawada saha exsisting email eka nemeida balanawa
    if (extUserByEmail != null && extUser.getEmail() != extUserByUserName.getEmail()) {
      return "Change Settings Not Completed : Email already exist...!";
    }

    // object is saved directly
    // try catch should write dueto access with database

    try {

      //old password ekak thiyenawada balanna
      if (changeUser.getOldpassword() != null) {   //password ekak ewala
         //ewapu password eka exsisting password ekata equal weada noweda
         if (bCryptPasswordEncoder.matches(changeUser.getOldpassword(),extUser.getPassword())) { 
          //compare karanawa bCryptPasswordEncoder magin. meya laga thiyenwa matches function eka , changeUser ha extUser laga thiyena oldpasswords,password compare karanne
        //matches function eken wenne denna equale nam true return karanawa
        if (!bCryptPasswordEncoder.matches(changeUser.getNewpassword(),extUser.getPassword())) { 
           //compare karanawa bCryptPasswordEncoder magin. meya laga thiyenwa matches function eka , changeUser ha extUser laga thiyena newpassword and password compare karanne. meya inequalenam,
          extUser.setPassword(bCryptPasswordEncoder.encode(changeUser.getNewpassword())); //exsisting userta set karanawa password eka changer userge new password eka
          
        }
        else{   //matches function eken wenne denna equale nowenam false return karanawa
            return "Change Settings Not Completed : Password not Change ...!";
        }

         }else{  //matches function eken wenne denna equale nowenam false return karanawa
             return "Change Settings Not Completed : Old Password not matched ...!";
         }
        
        
      }

      // exsisting user kenek innawa
      extUser.setUsername(changeUser.getUsername()); // change user object eken username eka aragena exsisting userge
                                                     // username eka lesa set karanawa
      extUser.setEmail(changeUser.getEmail());
      extUser.setUser_photo(changeUser.getUser_photo());

      userDao.save(extUser); // extUser wa save karanawa database eke
      return "OK";

    } catch (Exception e) {
      return "Update not completed :" + e.getMessage(); // exception.getMessage -- get the error message what
                                                        // is
                                                        // resaon to can't delete
    }

  }

// log unu kenata access karanna bari modules genwima
  // request mapping for load moduleWithoutUser UI [url ---> /moduleWithoutUser]
  @RequestMapping(value = "/moduleWithoutUser")
  // mapping function
  // ChangeUser ----- return html

  public List<privilagemodule> getModuleListByUser() { 

    // ChangeUser is a return type. so, creating function

    // carraying a authentication object using SecurityContextHolder , requesting
    // the context using getContext(), meet authentication object using
    // getAuthentication()
    // security details write in security file. this details are added to
    // SecurityContextHolder
    Authentication auth = SecurityContextHolder.getContext().getAuthentication();
    // near auth -- all details of logged user

    // log unu user ge user object eka
    User logedUser = userDao.getByUsername(auth.getName()); // authentication object eken user ge name eka gannawa
    //logune admin nam,
    if (auth.getName().equalsIgnoreCase("Admin")) {
      return new ArrayList<>(); //empty array List ekak return karanawa. enam adminta kisima module ekak unable wenne naha
    } else {
       return privilageModuleDao.getModuleByUser(logedUser.getUsername()); 
    }

   
  }

}