package lk.tharinducreation.dao;


import java.util.List;

import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;

import lk.tharinducreation.entity.PurchaseOrder;
import lk.tharinducreation.entity.PurchaseOrderStatus;



//JpaRepository is a generic dueto unique to one type
//link class of customer and data types of primary key
public interface PurchaseOrderDao extends JpaRepository<PurchaseOrder , Integer> {
    //write the query
    @Query(value = "SELECT coalesce(concat('PO',lpad(substring(max(po.purchaseorderno),3) + 1 , 6 , 0)),'PO000001') FROM tharinducreation.purchaseorder as po;", nativeQuery = true) //nativeQuery = true  reason --- default support to JPA Query. so if write native query that is mentioned
    
    //query output is string type 
    String getNextPurchaseOrderNo(); //@Query eke thiyena output eka getNextPurchaseOrderNo function's bodyata auto watenawa
    //Dao interface ekak nisa method define karanna puluwan bodya nathiwa

    //grn module eke supplier wa select karama ema supplierge status eka received wena purchase order tika purchase order dropdown ekata enna oni
    @Query(value = "SELECT * FROM tharinducreation.purchaseorder as po where po.supplier_id=? and po.purchaseorderstatus_id=1;",nativeQuery = true)//nativeQuery = true  reason --- default support to JPA Query. so if write native query that is mentioned
    List<PurchaseOrder> getSupplierOrderBysupplierSupplierStatus(Integer supplier_id);//methanata dena value eka parameter ekata pass we. purchaseorderstatus eka initial 1(received)

PurchaseOrder getReferenceById(PurchaseOrderStatus purchaseorderstatus_id);


}
