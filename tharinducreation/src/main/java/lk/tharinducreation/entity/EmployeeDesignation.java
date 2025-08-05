package lk.tharinducreation.entity;

import jakarta.persistence.Entity;
import jakarta.persistence.GeneratedValue;
import jakarta.persistence.GenerationType;
import jakarta.persistence.Id;
import jakarta.persistence.Table;
import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

@Entity // this class generate as an entity class and mapping with this table
@Table(name = "employeedesignation") // mapping with table of designation in db
@Data // generate getters , setters , toString
@AllArgsConstructor // all argument constructer
@NoArgsConstructor // default/empty constructer
public class EmployeeDesignation {

    @Id // primary key
    @GeneratedValue(strategy = GenerationType.IDENTITY) // auto increment AI
    private Integer id;

    private String name;

    private Integer roleid;

    private Boolean useraccount;
}
