package lk.tharinducreation.entity;

import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

@Data // generate getters , setters , toString
@AllArgsConstructor // all argument constructer
@NoArgsConstructor // default/empty constructer
public class ChangeUser {

    private String username;
    private String oldusername;
    private String newpassword;
    private String oldpassword;
    private String email;
    private byte[] user_photo;
}

//me entitya haduwe awashya details backend ekata yawanna haa backend eke change karana details front end ekata genwa ganimata