package lk.tharinducreation.dao;


import java.util.List;

import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;

import lk.tharinducreation.entity.Pricerequest;

//JpaRepository is a generic dueto unique to one type
//link class of employee and data types of primary key
public interface PricerequestDao extends JpaRepository<Pricerequest , Integer> {
    //write the query
    @Query(value = "SELECT coalesce(concat('PR',lpad(substring(max(pr.pricerequestno),3) + 1 , 6 , 0)),'PR000001') FROM tharinducreation.pricerequest as pr;", nativeQuery = true) //nativeQuery = true  reason --- default support to JPA Query. so if write native query that is mentioned
    
    //query output is string type 
    String getNextPricerequestNo(); //@Query eke thiyena output eka getNextPricerequestNo function's bodyata auto watenawa
    //Dao interface ekak nisa method define karanna puluwan bodya nathiwa

    //pr means object , new Pricerequest - take only selected columns so, called the constructor , columns are orderd by descending
    @Query("select new Pricerequest(pr.id,pr.item_id,pr.requiredate,pr.quentity,pr.pricerequeststatus_id)from Pricerequest pr order by pr.id desc")
    List<Pricerequest>findAll();

    // @Query(value = "SELECT * FROM tharinducreation.pricerequest as pr where id in(SELECT prhs.pricerequest_id FROM tharinducreation.pricerequest_has_supplier as prhs where prhs.supplier_id=?1)",nativeQuery = true)
    // List<Pricerequest> getpricerequestbysupplier(Integer supplierid);

//     SELECT * FROM tharinducreation.pricerequest as pr where pr.id in(SELECT prhs.pricerequest_id FROM tharinducreation.pricerequest_has_supplier 
// as prhs where prhs.supplier_id=1);

    @Query(value ="SELECT * FROM tharinducreation.pricerequest as pr where pr.id in(SELECT prhs.pricerequest_id FROM tharinducreation.pricerequest_has_supplier as prhs where prhs.supplier_id=?1)",nativeQuery = true)
    List<Pricerequest> getpricerequestbysupplier(Integer supplierid);
}
