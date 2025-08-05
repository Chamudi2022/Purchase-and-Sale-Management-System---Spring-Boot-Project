package lk.tharinducreation.entity;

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
@Table(name = "customer")  // mapping with table of customer in db
@Data  //generate getters , setters , toString
@AllArgsConstructor  //all argument constructer
@NoArgsConstructor  //default/empty constructer
public class Customer {

    @Id  // primary key
    @GeneratedValue(strategy = GenerationType.IDENTITY)  //auto increment   AI     
    private Integer id;

    @Column(name = "customerno" , unique = true)  //can't pass duplicate values   
    @Length(max = 8)
    @NotNull
    private String customerno; 

    @NotNull
    private String name;

    @NotNull
    @Column(name = "email" , unique = true) //can't pass duplicate values
    private String email;

    @NotNull
    @Length(max = 10)    
    private String mobileno;

    @Length(max = 10)
    private String landno; 

    @NotNull
    private String address;
 

    // private String note; 

    @NotNull
    private LocalDateTime added_datetime;

    private LocalDateTime updated_datetime; 

    private LocalDateTime deleted_datetime;

    @NotNull
    private Integer added_user; 

    private Integer updated_user;

    private Integer deleted_user;

    @NotNull
    @Column(name = "nic" , unique = true)  //can't pass duplicate values
    @Length(max = 12, min = 10)   
    private String nic;

    
    @ManyToOne
    @JoinColumn(name = "customerstatus_id" , referencedColumnName = "id")      //dueto customerstatus_id is a fk
    private CustomerStatus customerstatus_id;     //fk type = its class , reason -->  fk is a instance.
    //customerstatus_id --  customerstatus is table name , id -- fk wena table eke pk eka
   //this type is CustomerStatus - reason ORM ekedi fk ekakin enne wenath table ekaka record ekaka

    
}
