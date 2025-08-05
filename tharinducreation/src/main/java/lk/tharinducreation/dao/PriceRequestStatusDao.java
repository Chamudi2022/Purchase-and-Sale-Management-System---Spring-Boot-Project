package lk.tharinducreation.dao;

import org.springframework.data.jpa.repository.JpaRepository;

import lk.tharinducreation.entity.PricerequestStatus;

//JpaRepository is a generic dueto unique to one type
//link class of pricerequestStatus and data types of primary key
public interface PriceRequestStatusDao extends JpaRepository<PricerequestStatus,Integer> {

}
