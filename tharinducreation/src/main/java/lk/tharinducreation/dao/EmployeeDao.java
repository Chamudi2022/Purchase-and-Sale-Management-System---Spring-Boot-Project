package lk.tharinducreation.dao;

import java.util.List;

import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;

import lk.tharinducreation.entity.Employee;

//JpaRepository is a generic dueto unique to one type
//link class of employee and data types of primary key
public interface EmployeeDao extends JpaRepository<Employee , Integer> {
    //write the query
    @Query(value = "SELECT coalesce(concat('E',lpad(substring(max(e.employeeno),2) + 1 , 7 , 0)),'E0000001') FROM tharinducreation.employee as e;", nativeQuery = true) //nativeQuery = true  reason --- default support to JPA Query. so if write native query that is mentioned
    
    //query output is string type 
    String getNextEmpNo(); //@Query eke thiyena output eka getNextEmpNo function's bodyata auto watenawa
    //Dao interface ekak nisa method define karanna puluwan bodya nathiwa

    @Query(value = "select e from Employee e where e.nic= ?1")    //e -- employee has been shortes as e  ,  Employee  -- entity name
    Employee getByNic(String nic); //function has parameters. these are requested using ?

    @Query(value = "select e from Employee e where e.email =:email") // using param name
     //e -- employee has been shortes as e  ,  Employee  -- entity name
    Employee getByEmail(@Param("email")String email); //define param name

    @Query(value = "select e from Employee e where e.mobileno =:mobileno") // using param name
    //e -- employee has been shortes as e  ,  Employee  -- entity name
    Employee getByMobileNo(@Param("mobileno")String mobileno);

    @Query(value = "SELECT e FROM Employee e where e.id not in(select u.employee_id.id from User u where u.employee_id is not null)")
     //e -- employee has been shortes as e  ,  Employee  -- entity name            
    List<Employee> listWithoutUserAccount();
}
