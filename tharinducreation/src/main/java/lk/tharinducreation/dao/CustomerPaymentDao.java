package lk.tharinducreation.dao;

import java.util.List;

import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;

import lk.tharinducreation.entity.CustomerPayment;

//JpaRepository is a generic dueto unique to one type
//link class of customerpayment and data types of primary key
public interface CustomerPaymentDao extends JpaRepository<CustomerPayment , Integer> {
    //write the query
    @Query(value = "SELECT coalesce(concat('CP',lpad(substring(max(cp.customerpaymentno),3) + 1 , 6 , 0)),'CP000001') FROM tharinducreation.customerpayment as cp;", nativeQuery = true) //nativeQuery = true  reason --- default support to JPA Query. so if write native query that is mentioned
    
    //query output is string type 
    String getNextCustomerPaymentNo(); //@Query eke thiyena output eka getNextCustomerPaymentNo function's bodyata auto watenawa
    //Dao interface ekak nisa method define karanna puluwan bodya nathiwa


    //s means object , new CustomerPayment - take only selected columns so, called the constructor , columns are orderd by descending
    @Query("select new CustomerPayment(cp.id,cp.customerpaymentno,cp.paidamount,cp.balanceamount,cp.customerpaymentstatus_id)from CustomerPayment cp order by cp.id desc")
    List<CustomerPayment>findAll();

}
