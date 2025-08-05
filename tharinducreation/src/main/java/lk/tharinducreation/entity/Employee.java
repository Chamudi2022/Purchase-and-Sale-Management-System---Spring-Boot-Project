package lk.tharinducreation.entity;

import java.time.LocalDate;
import java.time.LocalDateTime;

import org.hibernate.validator.constraints.Length;


import jakarta.persistence.Column;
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
@Table(name = "employee")  // mapping with table of employee in db
@Data  //generate getters , setters , toString
@AllArgsConstructor  //all argument constructer
@NoArgsConstructor  //default/empty constructer
public class Employee {
 
// default / no argument constructer - parameters naha. meeka hadaladenawa lombook wala @NoArgsConstructor anotation eken
   // public Employee() {

   // }

   //@AllArgsConstructor - parammeters thiyenawa.

    @Id  // primary key
    @GeneratedValue(strategy = GenerationType.IDENTITY)  //auto increment   AI     
    private Integer id;

    @Column(name = "employeeno" , unique = true)  //can't pass duplicate values
    @Length(max = 8)
    @NotNull
    private String employeeno; 

    @NotNull
    private String fullname;

    @NotNull
    private String callingname; 

    //write getters/setters meeka automate karanawa lombook wala inna @Data anotation eken
    //public void setCallingName(String callingName){
    //   this.callingname = callingName;
    //}
    //public String getCallingName(){
       // return this.callingname;
    //}

    @NotNull
    @Column(name = "nic" , unique = true)  //can't pass duplicate values
    @Length(max = 12, min = 10)   
    private String nic;

    @NotNull
    private String gender; 

    @NotNull
    private LocalDate dob; 

    @NotNull
    @Column(name = "email" , unique = true) //can't pass duplicate values
    private String email;

    @NotNull
    private String civilstatus;

    @NotNull
    @Length(max = 10)    
    private String mobileno;

    @Length(max = 10)
    private String landno; 

    @NotNull
    private String address;

   //  private String note; 

    @NotNull
    private LocalDateTime added_datetime;
    //setter method ekak thamai setAdded_datetime

    private LocalDateTime update_datetime; 

    private LocalDateTime delete_datetime;

    @NotNull
    private Integer added_user; 

    private Integer update_user;

    private Integer delete_user;

    private byte[] emp_photo;

    @ManyToOne
    @JoinColumn(name = "employeedesignation_id" , referencedColumnName = "id")      //dueto designation_id is a fk
    private EmployeeDesignation employeedesignation_id;   //fk type = its class  , reason -->  fk is a instance.
    //employeedesignation_id  --- employeedesignation is table name , id -- fk wena table eke pk eka
    //this type is Designation - reason ORM ekedi fk ekakin enne wenath table ekaka record ekaka

    @ManyToOne
    @JoinColumn(name = "employeestatus_id" , referencedColumnName = "id")      //dueto designation_id is a fk
    private EmployeeStatus employeestatus_id;     //fk type = its class , reason -->  fk is a instance.
    //employeestatus_id --  employeestatus is table name , id -- fk wena table eke pk eka
   //this type is EmployeeStatus - reason ORM ekedi fk ekakin enne wenath table ekaka record ekaka


}
