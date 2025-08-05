package lk.tharinducreation.dao;

import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;

import lk.tharinducreation.entity.Privilage;





//JpaRepository is a generic dueto unique to one type
//link class of Privilage and data types of primary key
public interface PrivilageDao extends JpaRepository<Privilage,Integer> {

    @Query("select p from Privilage p where p.role_id.id =?1 and p.privilagemodule_id.id =?2") //  role_id is a role object (fk - Privilage.java) so, requesting role_id's pk
    //privilagemodule_id is a role object privilagemodule object.  (fk - Privilage.java) so, requesting privilagemodule_id's pk
    Privilage getPrivilageByRoleModule(Integer roleid, Integer privilagemoduleid); //1 roleid , 2 privilagemoduleid

    //in -- inner query
    //bit_or -- a bitwise OR operation across all values in a column.  this is used  to combine multiple boolean (0 or 1) values.
    //getting user id in relevent username from user table.need to bring roles of role id to relevent user via user_has_role. check whether this role id exisit in privilage table. if this roles exixited the db, should bring privilagemodule id from  privilagemodule table regarding relevent username. finally can get privilage.
    @Query(value = "SELECT bit_or(p.privi_select) as sel, bit_or(p.privi_insert) as inst, bit_or(p.privi_update) as upt,bit_or(p.privi_delete) as del FROM tharinducreation.privilage as p where p.privilagemodule_id in (select pm.id from tharinducreation.privilagemodule as pm where pm.name=?2) and p.role_id in (select uhr.role_id from tharinducreation.user_has_role as uhr where uhr.user_id in (select u.id from tharinducreation.user as u where u.username=?1));" , nativeQuery = true)
    String getUserPrivilageByUserModule(String username, String modulename);   //return value. this hase been called UserPrivilageController.java

             
}
