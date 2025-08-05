package lk.tharinducreation.dao;

import org.springframework.data.jpa.repository.JpaRepository;

import lk.tharinducreation.entity.PriceListStatus;

//JpaRepository is a generic dueto unique to one type
//link class of priceListStatus and data types of primary key
public interface PriceListStatusDao extends JpaRepository<PriceListStatus,Integer> {

}
