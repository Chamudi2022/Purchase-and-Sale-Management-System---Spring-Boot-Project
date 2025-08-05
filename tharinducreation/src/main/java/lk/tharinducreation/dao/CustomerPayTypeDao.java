package lk.tharinducreation.dao;

import org.springframework.data.jpa.repository.JpaRepository;

import lk.tharinducreation.entity.CustomerPayType;



//JpaRepository is a generic dueto unique to one type
//link class of CustomerPayType and data types of primary key
public interface CustomerPayTypeDao extends JpaRepository<CustomerPayType,Integer> {

}
