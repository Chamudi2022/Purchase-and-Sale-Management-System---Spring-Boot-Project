package lk.tharinducreation.dao;

import org.springframework.data.jpa.repository.JpaRepository;

import lk.tharinducreation.entity.SupplierPaymentStatus;

//JpaRepository is a generic dueto unique to one type
//link class of supplierPaymentStatus and data types of primary key
public interface SupplierPaymentStatusDao extends JpaRepository<SupplierPaymentStatus,Integer> {

}
