package lk.tharinducreation.dao;

import org.springframework.data.jpa.repository.JpaRepository;

import lk.tharinducreation.entity.ItemCategory;




//JpaRepository is a generic dueto unique to one type
//link class of ItemCategory and data types of primary key
public interface ItemCategoryDao extends JpaRepository<ItemCategory,Integer> {

}
