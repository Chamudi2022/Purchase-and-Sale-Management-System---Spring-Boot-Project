package lk.tharinducreation.dao;

import org.springframework.data.jpa.repository.JpaRepository;

import lk.tharinducreation.entity.CustomerOrderStatus;


//JpaRepository is a generic dueto unique to one type
//link class of employeeStatus and data types of primary key
public interface CustomerOrderStatusDao extends JpaRepository<CustomerOrderStatus,Integer> {

}
