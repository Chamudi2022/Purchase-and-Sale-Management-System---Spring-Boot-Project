package lk.tharinducreation.dao;

import org.springframework.data.jpa.repository.JpaRepository;

import lk.tharinducreation.entity.ItemMeasuringType;




//JpaRepository is a generic dueto unique to one type
//link class of ItemMeasuringType and data types of primary key
public interface ItemMeasuringTypeDao extends JpaRepository<ItemMeasuringType,Integer> {

}
