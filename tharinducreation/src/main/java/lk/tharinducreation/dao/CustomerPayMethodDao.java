package lk.tharinducreation.dao;

import org.springframework.data.jpa.repository.JpaRepository;

import lk.tharinducreation.entity.CustomerPayMethod;

//JpaRepository is a generic dueto unique to one type
//link class of CustomerPayMethod and data types of primary key
public interface CustomerPayMethodDao extends JpaRepository<CustomerPayMethod,Integer> {
             
}
