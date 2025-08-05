package lk.tharinducreation.dao;

import org.springframework.data.jpa.repository.JpaRepository;

import lk.tharinducreation.entity.Vechicle;

//JpaRepository is a generic dueto unique to one type
//link class of vechicle and data types of primary key
public interface VechicleDao extends JpaRepository<Vechicle,Integer> {

}
