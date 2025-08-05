package lk.tharinducreation.dao;

import org.springframework.data.jpa.repository.JpaRepository;

import lk.tharinducreation.entity.CustomerStatus;


//JpaRepository is a generic dueto unique to one type
//link class of customerStatus and data types of primary key
public interface CustomerStatusDao extends JpaRepository<CustomerStatus,Integer> {

}
