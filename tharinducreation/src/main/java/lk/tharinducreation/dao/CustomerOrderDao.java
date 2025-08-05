package lk.tharinducreation.dao;


import java.util.List;

import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;

import lk.tharinducreation.entity.CustomerOrder;

//JpaRepository is a generic dueto unique to one type
//link class of employee and data types of primary key
public interface CustomerOrderDao extends JpaRepository<CustomerOrder , Integer> {
    //write the query
    @Query(value = "SELECT coalesce(concat('CO',lpad(substring(max(co.customerorderno),3) + 1 , 6 , 0)),'CO000001') FROM tharinducreation.customerorder as co;", nativeQuery = true) //nativeQuery = true  reason --- default support to JPA Query. so if write native query that is mentioned
    //query output is string type 
    String getNextCustomerOrderNo(); //@Query eke thiyena output eka getNextEmpNo function's bodyata auto watenawa
    //Dao interface ekak nisa method define karanna puluwan bodya nathiwa

    @Query(value = "select co from CustomerOrder co where co.mobileno =:mobileno") // using param name
    //co -- customerorder has been shortes as co  ,  CustomerOrder  -- entity name
    CustomerOrder getByMobileNo(@Param("mobileno")String mobileno);
   

    //customer invoice module eke customerwa select karama e customerge customer order eke status eka created wena orders customer order dropdown ekata enna oni.
    //write the query
    @Query(value = "SELECT * FROM tharinducreation.customerorder as co where co.customer_id=?1 and co.customerorderstatus_id=1;", nativeQuery = true) //nativeQuery = true  reason --- default support to JPA Query. so if write native query that is mentioned
    List<CustomerOrder> getCustomerOrderBycustomerCustomerStatus(Integer customer_id); //methanata dena value eka parameter ekata pass we. customerorderstatus eka initial 1(pending)

   
    
}
