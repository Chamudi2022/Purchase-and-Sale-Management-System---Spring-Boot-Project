package lk.tharinducreation.dao;

import java.util.List;

import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;

import lk.tharinducreation.entity.Supplier;

//JpaRepository is a generic dueto unique to one type
//link class of supplier and data types of primary key
public interface SupplierDao extends JpaRepository<Supplier , Integer> {
    //write the query
    @Query(value = "SELECT coalesce(concat('S',lpad(substring(max(s.supplierno),2) + 1 , 7 , 0)),'S0000001') FROM tharinducreation.supplier as s", nativeQuery = true) //nativeQuery = true  reason --- default support to JPA Query. so if write native query that is mentioned
    
    //query output is string type 
    String getNextSupplierNo(); //@Query eke thiyena output eka getNextEmpNo function's bodyata auto watenawa
    //Dao interface ekak nisa method define karanna puluwan bodya nathiwa

    
    @Query(value = "select s from Supplier s where s.email =:email") // using param name
     //s -- supplier has been shortes as s  , Supplier  -- entity name
    Supplier getByEmail(@Param("email")String email); //define param name

    @Query(value = "select s from Supplier s where s.mobileno =:mobileno") // using param name
    //s -- supplier has been shortes as s  ,  Supplier  -- entity name
    Supplier getByMobileNo(@Param("mobileno")String mobileno);

    //s means object , new Supplier - take only selected columns so, called the constructor , columns are orderd by descending
    @Query("select new Supplier(s.id,s.name,s.email,s.mobileno,s.creaditamount,s.ariaseamount,s.supplierstatus_id)from Supplier s order by s.id desc")
    List<Supplier>findAll();


     //price request module eke thiyena item drop down eke item ekak select karama ema item eka supply karana suppliers la supplier drop down eke auto display wiya yuthui
     //items wala columns siyalla genne nathiwa selected items witharak ganimata new item() lesa constructer ekak use karanna. mema constructor eka item.java wala define karagatha yuthi
    // @Query("select new Supplier(s.id,s.name,s.supplierno,s.email) s from Supplier s where s.id in(select shi.supplier_id.id //from SupplierHasItem shi where shi.item.id=?1)")
     //purchaseorder ekedi supplier wa select karama ema supplier supply karana items witharak item drop down eke penwimata me querya liwwe.
     //List<Supplier>getListWithItem(Integer itemid);

    //  @Query(value = "SELECT * FROM tharinducreation.supplier as s where id in(select shi.item_id from tharinducreation.supplier_has_item as shi where shi.item_id=?1);" ,nativeQuery = true)
    //  List<Supplier>getListWithItem(Integer itemid);

    
      @Query(value = "SELECT * FROM tharinducreation.supplier as s where id in(select shi.supplier_id from tharinducreation.supplier_has_item as shi where shi.item_id=?1);" ,nativeQuery = true)
      List<Supplier>getListWithItem(Integer itemid);

    //  @Query(value = "SELECT * FROM tharinducreation.supplier AS s WHERE s.id IN ("SELECT shi.supplier_id FROM tharinducreation.supplier_has_item AS shi WHERE shi.item_id = ?1)", nativeQuery = true)
    //   List<Supplier> getListWithItem(Integer itemid);


   

}
