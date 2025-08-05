package lk.tharinducreation.dao;

import org.springframework.data.jpa.repository.JpaRepository;

import lk.tharinducreation.entity.ItemStatus;




//JpaRepository is a generic dueto unique to one type
//link class of ItemStatus and data types of primary key
public interface ItemStatusDao extends JpaRepository<ItemStatus,Integer> {

}
