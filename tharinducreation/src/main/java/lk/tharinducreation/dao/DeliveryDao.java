package lk.tharinducreation.dao;


import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import lk.tharinducreation.entity.Delivery;



//JpaRepository is a generic dueto unique to one type
//link class of delivery and data types of primary key
public interface DeliveryDao extends JpaRepository<Delivery , Integer> {
    //write the query - query liyanne developerge delivery requiremnets walata
    @Query(value = "SELECT coalesce(concat('D',lpad(substring(max(d.deliveryno),2) + 1 , 7 , 0)),'D0000001') FROM tharinducreation.delivery as d;", nativeQuery = true) //nativeQuery = true  reason --- default support to JPA Query. so if write native query that is mentioned
    //query output is string type 
    String getNextDeliveryNo(); //@Query eke thiyena output eka getNextDeliveryNo function's bodyata auto watenawa
    //Dao interface ekak nisa method define karanna puluwan bodya nathiwa

   
   
}
