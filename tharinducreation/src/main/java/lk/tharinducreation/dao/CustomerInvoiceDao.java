package lk.tharinducreation.dao;


import java.util.List;

import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;

import lk.tharinducreation.entity.CustomerInvoice;


//JpaRepository is a generic dueto unique to one type
//link class of Grn and data types of primary key
public interface CustomerInvoiceDao extends JpaRepository<CustomerInvoice,Integer> {
    //write the query
    @Query(value = "SELECT coalesce(concat('CI',lpad(substring(max(ci.customerinvoiceno),3) + 1 , 6 , 0)),'CI000001') FROM tharinducreation.customerinvoice as ci;", nativeQuery = true) //nativeQuery = true  reason --- default support to JPA Query. so if write native query that is mentioned
    
    //query output is string type 
    String getNextCustomerInvoiceNo(); //@Query eke thiyena output eka getNextCustomerInvoiceNo function's bodyata auto watenawa
    //Dao interface ekak nisa method define karanna puluwan bodya nathiwa

    //customer invoice module eke customer kenek select karama ema customerta adala customer invoice no eka customer invoice drop down ekata enna oni
    @Query(value = "SELECT * FROM tharinducreation.customerinvoice as ci where ci.netamount <> ci.paidamount and ci.customerorder_id in(SELECT co.id FROM tharinducreation.customerorder as co  where co.customer_id=?)", nativeQuery = true)
    List<CustomerInvoice>getListWithCustomerInvoiceByCustomer(Integer Customer);

    
}
