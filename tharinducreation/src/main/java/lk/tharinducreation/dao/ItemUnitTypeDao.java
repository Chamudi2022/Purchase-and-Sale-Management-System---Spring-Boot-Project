package lk.tharinducreation.dao;

import org.springframework.data.jpa.repository.JpaRepository;

import lk.tharinducreation.entity.ItemUnitType;




//JpaRepository is a generic dueto unique to one type
//link class of ItemUnitType and data types of primary key
public interface ItemUnitTypeDao extends JpaRepository<ItemUnitType,Integer> {

}
