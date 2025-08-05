package lk.tharinducreation.dao;

import org.springframework.data.jpa.repository.JpaRepository;

import lk.tharinducreation.entity.GrnStatus;

//JpaRepository is a generic dueto unique to one type
//link class of grnStatus and data types of primary key
public interface GrnStatusDao extends JpaRepository<GrnStatus,Integer> {

}
