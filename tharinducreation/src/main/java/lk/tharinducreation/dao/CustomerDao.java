package lk.tharinducreation.dao;


import java.util.List;

import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;

import lk.tharinducreation.entity.Customer;



//JpaRepository is a generic dueto unique to one type
//link class of customer and data types of primary key
public interface CustomerDao extends JpaRepository<Customer , Integer> {
    //write the query - query liyanne developerge customer requiremnets walata
    @Query(value = "SELECT coalesce(concat('C',lpad(substring(max(c.customerno),2) + 1 , 7 , 0)),'C0000001') FROM tharinducreation.customer as c;", nativeQuery = true) //nativeQuery = true  reason --- default support to JPA Query. so if write native query that is mentioned
    //query output is string type 
    String getNextCustomerNo(); //@Query eke thiyena output eka getNextCustomerNo function's bodyata auto watenawa
    //Dao interface ekak nisa method define karanna puluwan bodya nathiwa

    @Query(value = "select c from Customer c where c.email =:email") // using param name
     //c -- customer has been shortes as c  ,  Customer  -- entity name
    Customer getByEmail(@Param("email")String email); //define param name

    @Query(value = "select c from Customer c where c.mobileno =:mobileno") // using param name
    //c -- customer has been shortes as c  ,  Customer  -- entity name
    Customer getByMobileNo(@Param("mobileno")String mobileno);

     @Query(value = "SELECT * FROM tharinducreation.customer as c where c.id in(SELECT co.customer_id FROM tharinducreation.customerorder as co where co.customerorderstatus_id=1);", nativeQuery = true)
    List<Customer> getCustomerByCustomerOrderStatus();
   
}
