package lk.tharinducreation.dao;

import org.springframework.data.jpa.repository.JpaRepository;

import lk.tharinducreation.entity.CustomerInvoiceStatus;

//JpaRepository is a generic dueto unique to one type
//link class of customerInvoiceStatus and data types of primary key
public interface CustomerInvoiceStatusDao extends JpaRepository<CustomerInvoiceStatus,Integer> {

}
