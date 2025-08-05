package lk.tharinducreation.dao;


import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;

import lk.tharinducreation.entity.Inventory;


//JpaRepository is a generic dueto unique to one type
//link class of customer and data types of primary key
public interface InventoryDao extends JpaRepository<Inventory , Integer> {
    
   @Query(value = "SELECT * FROM tharinducreation.iteminventory as inv where inv.item_id=?1",nativeQuery = true)
   Inventory getInventory(Integer id);
}
