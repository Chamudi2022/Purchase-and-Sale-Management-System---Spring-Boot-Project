package lk.tharinducreation.dao;

import java.util.List;

import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;

import lk.tharinducreation.entity.User;

//JpaRepository is a generic dueto unique to one type
//link class of User and data types of primary key
public interface UserDao extends JpaRepository<User, Integer> {

    //write the query
    @Query(value = "select u from User u where u.username=?1") //u -- User has been shortes as u  , User  -- entity name
    User getByUsername(String username);  //function has parameters. these are requested using ?

    //write the query
    @Query(value = "select u from User u where u.username<> ?1 and u.username <> 'Admin' order by u.id desc")
    List<User>findAll(String username);
    //system ekata logged unu userwa ha adminwa pennanne naha table eke
    //<> not equale


   @Query(value = "select u from User u where u.email =:email") // using param name
     //e -- user has been shortes as e  ,  User  -- entity name
    User getByEmail(@Param("email")String email); //define param name

}


  
  

