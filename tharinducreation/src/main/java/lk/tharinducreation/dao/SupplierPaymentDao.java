package lk.tharinducreation.dao;

import java.util.List;

import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;

import lk.tharinducreation.entity.SupplierPayment;

//JpaRepository is a generic dueto unique to one type
//link class of supplier and data types of primary key
public interface SupplierPaymentDao extends JpaRepository<SupplierPayment , Integer> {
    //write the query
    @Query(value = "SELECT coalesce(concat('SP',lpad(substring(max(sp.paymentdetailsno),3) + 1 , 6 , 0)),'SP000001') FROM tharinducreation.supplierpayment as sp;", nativeQuery = true) //nativeQuery = true  reason --- default support to JPA Query. so if write native query that is mentioned
    
    //query output is string type 
    String getNextSupplierPaymentNo(); //@Query eke thiyena output eka getNextSupplierPaymentNo function's bodyata auto watenawa
    //Dao interface ekak nisa method define karanna puluwan bodya nathiwa


    //s means object , new SupplierPayment - take only selected columns so, called the constructor , columns are orderd by descending
    @Query("select new SupplierPayment(s.id,s.paymentdetailsno,s.supplier_id,s.totalamount,s.paidamount,s.balanceamount,s.supplierpaymentstatus_id)from SupplierPayment s order by s.id desc")
    List<SupplierPayment>findAll();


   // List<SupplierPayment> getGrnBysupplierGrnStatus(Integer supplier_id);


     


   

}
