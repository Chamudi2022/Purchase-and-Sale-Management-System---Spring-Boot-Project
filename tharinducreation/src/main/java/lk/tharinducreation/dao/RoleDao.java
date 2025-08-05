package lk.tharinducreation.dao;

import java.util.List;

import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;

import lk.tharinducreation.entity.Role;

//JpaRepository is a generic dueto unique to one type
//link class of Designation and data types of primary key
public interface RoleDao extends JpaRepository<Role,Integer> {

    //write the query
    @Query("select r from Role r where r.name<>'Admin'") //getting other roles without Admin
    List<Role> listWithoutAdmin();
             
}
