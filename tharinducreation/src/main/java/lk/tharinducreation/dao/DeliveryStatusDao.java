package lk.tharinducreation.dao;

import org.springframework.data.jpa.repository.JpaRepository;

import lk.tharinducreation.entity.DeliveryStatus;

//JpaRepository is a generic dueto unique to one type
//link class of deliveryStatus and data types of primary key
public interface DeliveryStatusDao extends JpaRepository<DeliveryStatus,Integer> {

}
