package lk.tharinducreation.dao;

import org.springframework.data.jpa.repository.JpaRepository;

import lk.tharinducreation.entity.SupplierStatus;

//JpaRepository is a generic dueto unique to one type
//link class of supplierStatus and data types of primary key
public interface SupplierStatusDao extends JpaRepository<SupplierStatus,Integer> {

}
