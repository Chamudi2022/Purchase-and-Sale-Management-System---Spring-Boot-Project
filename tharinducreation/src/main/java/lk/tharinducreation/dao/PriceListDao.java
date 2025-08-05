package lk.tharinducreation.dao;


import java.util.List;

import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import lk.tharinducreation.entity.PriceList;



//JpaRepository is a generic dueto unique to one type
//link class of PriceList and data types of primary key
public interface PriceListDao extends JpaRepository<PriceList , Integer> {
    //write the query
    @Query(value = "SELECT coalesce(concat('PL',lpad(substring(max(pl.pricelistno),3) + 1 , 6 , 0)),'PL000001') FROM tharinducreation.pricelist as pl;", nativeQuery = true) //nativeQuery = true  reason --- default support to JPA Query. so if write native query that is mentioned
    
    //query output is string type 
    String getNextPriceListNo(); //@Query eke thiyena output eka getNextPriceListNo function's bodyata auto watenawa
    //Dao interface ekak nisa method define karanna puluwan bodya nathiwa


    //supplier supply karana items witharak item drop down ekata enna oni. ethanin select karana item ekata adalawa price list no eka price list drop down ekata enna oni.
    //supplier_id walin enne object eka eyin supplier wala pk eka gannawa.
      @Query(value = "SELECT pl from PriceList pl where pl.supplier_id.id=?1 and pl.pricerequest_id.item_id.id=?2 and pl.validdate > current_date") 
      List<PriceList> getPriceListBySupplierItem(Integer supplierid, Integer itemid);

}
