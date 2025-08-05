package lk.tharinducreation.service;

import java.util.HashSet;
import java.util.Set;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.security.core.GrantedAuthority;
import org.springframework.security.core.authority.SimpleGrantedAuthority;

import org.springframework.security.core.userdetails.UserDetails;
import org.springframework.security.core.userdetails.UserDetailsService;
import org.springframework.security.core.userdetails.UsernameNotFoundException;
import org.springframework.stereotype.Service;

import jakarta.transaction.Transactional;
import lk.tharinducreation.dao.UserDao;
import lk.tharinducreation.entity.Role;
import lk.tharinducreation.entity.User;

@Service //can configuration file to load MyUserServicesDetail.java
//class of UserDetailsService has in security
public class MyUserServicesDetail implements UserDetailsService {

    //carrying user details from db

   @Autowired     //generate instance
   private UserDao userDao;

    @Override
    @Transactional  //to access List , Set

    //check whther have a user, relevent to username. if has a user, return user details a object relevent user
    //check this object, after meet access for modules

        //(String username) - username parametor should be equeled properties of username in user entity
    public UserDetails loadUserByUsername(String username) throws UsernameNotFoundException {
         
        System.out.println(username);

        //getting user object from db
        User extUser = userDao.getByUsername(username); //username come from query of UserDao
        //user's details give to object of UserDetails and return security user object

        System.out.println(extUser);
        //create authority set<giving authority>
             //adding user roles from for loop to authority. extUser has roles. roles found many to many relationship in User.java
        Set<GrantedAuthority> authority = new HashSet<>();
        //user role set have near extUser. this role set should be put to set of GrantedAuthority 
        for(Role userRole : extUser.getRoles()){  //found Role object
            authority.add(new SimpleGrantedAuthority(userRole.getName()));
            //adding to authority. call counstructor of SimpleGrantedAuthority and pass String role for SimpleGrantedAuthority
        }
       
       //user's details give to object of UserDetails and return security user object. getting extUser's username,password,status 
       return new org.springframework.security.core.userdetails.User(extUser.getUsername(),extUser.getPassword(),extUser.getStatus(),true,true,true,authority); //AccountNonExpired, credentialNonExpired, acc set defualt value, add authority set. authority set has benn defined above 
    }

}
