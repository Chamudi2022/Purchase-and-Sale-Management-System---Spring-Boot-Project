package lk.tharinducreation.dao;


import java.util.List;

import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;

import lk.tharinducreation.entity.Grn;


//JpaRepository is a generic dueto unique to one type
//link class of Grn and data types of primary key
public interface GrnDao extends JpaRepository<Grn,Integer> {
    //write the query
    @Query(value = "SELECT coalesce(concat('G',lpad(substring(max(g.grnno),2) + 1 , 7 , 0)),'G0000001') FROM tharinducreation.grn as g;", nativeQuery = true) //nativeQuery = true  reason --- default support to JPA Query. so if write native query that is mentioned
    
    //query output is string type 
    String getNextGrnNo(); //@Query eke thiyena output eka getNextGrnNo function's bodyata auto watenawa
    //Dao interface ekak nisa method define karanna puluwan bodya nathiwa

    //supplier wa select karama ema supplierta adala grn enna oni status eka received wena
    @Query(value = "SELECT * FROM tharinducreation.grn as g where g.supplier_id=? and g.grnstatus_id=1;",nativeQuery = true)
    List<Grn> getGrnBysupplierGrnStatus(Integer supplier_id);//methanata dena value eka parameter ekata pass we. grnstatus eka initial 1(received)

}
