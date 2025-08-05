package lk.tharinducreation.entity;

import java.time.LocalDateTime;
import java.util.Set;

import jakarta.persistence.CascadeType;
import jakarta.persistence.Column;
import jakarta.persistence.Entity;
import jakarta.persistence.GeneratedValue;
import jakarta.persistence.GenerationType;
import jakarta.persistence.Id;
import jakarta.persistence.JoinColumn;
import jakarta.persistence.JoinTable;
import jakarta.persistence.ManyToMany;
import jakarta.persistence.ManyToOne;
import jakarta.persistence.Table;
import jakarta.validation.constraints.NotNull;
import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

@Entity   // this class generate as an entity class and mapping with this table
@Table(name = "user")  // mapping with table of user in db
@Data  //generate getters , setters , toString
@AllArgsConstructor  //all argument constructer
@NoArgsConstructor  //default/empty constructer
public class User {

 @Id  // primary key
@GeneratedValue(strategy = GenerationType.IDENTITY)  //auto increment   AI     
private Integer id;

@NotNull
@Column(name = "username" , unique = true) //can't pass duplicate values
private String username; 

@NotNull
private String password; 

@NotNull
@Column(name = "email" , unique = true) //can't pass duplicate values
private String email; 

@NotNull
private Boolean status;

@NotNull
private LocalDateTime added_datetime;

private LocalDateTime updated_datetime;

private LocalDateTime deleted_datetime; 

@NotNull
private Integer added_user;  

private Integer updated_user;

private Integer deleted_user; 


// private String note; 

private byte[] user_photo;

@ManyToOne(optional = true)  //not required
@JoinColumn(name = "employee_id" , referencedColumnName = "id")      //dueto employee_id is a fk
private Employee employee_id;  //fk type = its class  , reason -->  fk is a instance.
 //employee_id --  employee is table name , id -- fk wena table eke pk eka

//this type is Employee - reason ORM ekedi fk ekakin enne wenath table ekaka record ekaka

@ManyToMany(cascade = CascadeType.MERGE)                  //we want to access,add,remove,read data has other side.
@JoinTable(name = "user_has_role", joinColumns = @JoinColumn(name="user_id") , inverseJoinColumns = @JoinColumn(name = "role_id") )
private Set<Role> roles;  //Set damme many nisa , Role - type , roles - property


}
