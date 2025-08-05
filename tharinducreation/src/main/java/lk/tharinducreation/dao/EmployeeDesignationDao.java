package lk.tharinducreation.dao;

import org.springframework.data.jpa.repository.JpaRepository;

import lk.tharinducreation.entity.EmployeeDesignation;

//JpaRepository is a generic dueto unique to one type
//link class of Designation and data types of primary key
public interface EmployeeDesignationDao extends JpaRepository<EmployeeDesignation,Integer> {
             
}
