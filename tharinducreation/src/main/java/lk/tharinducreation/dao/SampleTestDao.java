package lk.tharinducreation.dao;


import java.util.List;

import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;

import lk.tharinducreation.entity.SampleTest;

//JpaRepository is a generic dueto unique to one type
//link class of employee and data types of primary key
public interface SampleTestDao extends JpaRepository<SampleTest , Integer> {

    @Query(value = "SELECT * FROM tharinducreation.sample_test as st where st.test_category_id=?1 and st.test_type_id=?2;",nativeQuery = true)
    List<SampleTest> getByTypeCategory(Integer type, Integer category);


   
   
}
