package lk.tharinducreation.dao;

import java.util.List;

import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;

import lk.tharinducreation.controller.privilagemodule;
import lk.tharinducreation.entity.PrivilageModule;

//JpaRepository is a generic dueto unique to one type
//link class of Privilage and data types of primary key
public interface PrivilageModuleDao extends JpaRepository<PrivilageModule,Integer> {

    // 1) username eka dunnama eyata permission nathi modules ganima. 2) me userta thiyena roles soya ganima 3) e user role ekata adala privilage modules illaganiama(select privilage hambawela thiyena modules tika) 
  //final output eka ganne module table eken 
  @Query(value = "SELECT * FROM tharinducreation.privilagemodule as pm where pm.id not in(SELECT p.privilagemodule_id FROM tharinducreation.privilage as p where p.privi_select=true and p.role_id in(SELECT uhr.role_id FROM tharinducreation.user_has_role as uhr where uhr.user_id in(SELECT u.id FROM tharinducreation.user as u where u.username=?1)));",nativeQuery = true)
  List<privilagemodule> getModuleByUser(String username);

}
