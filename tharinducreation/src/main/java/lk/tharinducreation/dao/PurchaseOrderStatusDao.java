package lk.tharinducreation.dao;

import org.springframework.data.jpa.repository.JpaRepository;

import lk.tharinducreation.entity.PurchaseOrderStatus;

//JpaRepository is a generic dueto unique to one type
//link class of purchaseOrderStatus and data types of primary key
public interface PurchaseOrderStatusDao extends JpaRepository<PurchaseOrderStatus,Integer> {

}
