package lk.tharinducreation.entity;


import jakarta.persistence.Entity;
import jakarta.persistence.GeneratedValue;
import jakarta.persistence.GenerationType;
import jakarta.persistence.Id;
import jakarta.persistence.JoinColumn;
import jakarta.persistence.ManyToOne;
import jakarta.persistence.Table;
import jakarta.validation.constraints.NotNull;
import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

@Entity   // this class generate as an entity class and mapping with this table
@Table(name = "sample_test")  // mapping with table of employee in db
@Data  //generate getters , setters , toString
@AllArgsConstructor  //all argument constructer
@NoArgsConstructor  //default/empty constructer
public class SampleTest {
 
// default / no argument constructer - parameters naha. meeka hadaladenawa lombook wala @NoArgsConstructor anotation eken
   // public Employee() {

   // }

   //@AllArgsConstructor - parammeters thiyenawa.

    @Id  // primary key
    @GeneratedValue(strategy = GenerationType.IDENTITY)  //auto increment   AI     
    private Integer id;
 
    @NotNull
    private String name;

    @ManyToOne
    @JoinColumn(name = "test_category_id" , referencedColumnName = "id")      //dueto designation_id is a fk
    private TestCategory test_category_id;   //fk type = its class  , reason -->  fk is a instance.
    //employeedesignation_id  --- employeedesignation is table name , id -- fk wena table eke pk eka
    //this type is Designation - reason ORM ekedi fk ekakin enne wenath table ekaka record ekaka

    @ManyToOne
    @JoinColumn(name = "test_type_id" , referencedColumnName = "id")      //dueto designation_id is a fk
    private TestType test_type_id;     //fk type = its class , reason -->  fk is a instance.
    //employeestatus_id --  employeestatus is table name , id -- fk wena table eke pk eka
   //this type is EmployeeStatus - reason ORM ekedi fk ekakin enne wenath table ekaka record ekaka


}
