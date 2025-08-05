package lk.tharinducreation.dao;

import org.springframework.data.jpa.repository.JpaRepository;

import lk.tharinducreation.entity.CustomerPaymentStatus;

//JpaRepository is a generic dueto unique to one type
//link class of customerPaymentStatus and data types of primary key
public interface CustomerPaymentStatusDao extends JpaRepository<CustomerPaymentStatus,Integer> {

}
