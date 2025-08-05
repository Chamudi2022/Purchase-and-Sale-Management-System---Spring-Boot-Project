package lk.tharinducreation.controller;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Controller;

import lk.tharinducreation.dao.PrivilageDao;
import lk.tharinducreation.entity.Privilage;

@Controller
public class UserPrivilageController {

    //creating an instance privilageDao  reason --> returning data using dao.
    @Autowired
    private PrivilageDao privilageDao;   //generate instance

    //taking information of privilage and return to backend

    //define function for get privilage by given username and module name
    public Privilage getPrivilageByUserPrivilage(String username, String modulename){
        //create privilage object
        Privilage userPrivilage = new Privilage();
        //If the username is "Admin," all privileges (insert, update, and delete) are set to true:
                      
            if (username.equalsIgnoreCase("Admin")) {
            //adminta select,insert,update,delete okkoma true kare adminge data database eke naha
            userPrivilage.setPrivi_select(true);   //admin have all select privilage for all modules
            userPrivilage.setPrivi_insert(true);   //admin have all insert privilage for all modules
            userPrivilage.setPrivi_update(true);   //admin have all update privilage for all modules
            userPrivilage.setPrivi_delete(true);   //admin have all delete privilage for all modules
        } else {
            // Retrieving User Privileges from the Database
                  //If the user is not an admin, their privileges are fetched from privilageDao, which likely interacts with a database
            String userPrivilageString = privilageDao.getUserPrivilageByUserModule(username, modulename);
            //Splitting Privileges into an Array:

            //The privileges are stored as a comma-separated string (e.g., "1,0,1,0"), which is split into an array.
            String[] userPrivilageArray = userPrivilageString.split(",");
            System.out.println(userPrivilageArray);
           // The method converts privilege values ("1" for true, "0" for false) into boolean values and assigns them to the Privilage object.

            //assign privilages of select, insert, update, delete for user
            userPrivilage.setPrivi_select(userPrivilageArray[0].equals("1")); //value has index o, if this value equale 1, return true 
            userPrivilage.setPrivi_insert(userPrivilageArray[1].equals("1")); //value has index 1, if this value equale 1, return true 
            userPrivilage.setPrivi_update(userPrivilageArray[2].equals("1")); //value has index 2, if this value equale 1, return true 
            userPrivilage.setPrivi_delete(userPrivilageArray[3].equals("1")); //value has index 3, if this value equale 1, return true 
        
        }

    
        //Returning the Privilege Object
        return userPrivilage;
        //The method finally returns the Privilage object with the assigned permissions.
    }

}
