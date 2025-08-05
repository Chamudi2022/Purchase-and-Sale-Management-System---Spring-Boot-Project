package lk.tharinducreation.entity;

import java.time.LocalDate;
import java.time.LocalDateTime;
import java.util.Set;

import org.hibernate.validator.constraints.Length;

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
@Table(name = "pricerequest")  // mapping with table of pricerequest in db
@Data  //generate getters , setters , toString
@AllArgsConstructor  //all argument constructer
@NoArgsConstructor  //default/empty constructer
public class Pricerequest {

    @Id  // primary key
    @GeneratedValue(strategy = GenerationType.IDENTITY)  //auto increment   AI     
    private Integer id;

    @Column(name = "pricerequestno" , unique = true)  //can't pass duplicate values
    @Length(max = 8)
    @NotNull
    private String pricerequestno; 

    @NotNull
    private LocalDate requiredate; 

   //  private String note; 

    @NotNull
    private LocalDateTime added_datetime;
    //setter method ekak thamai setAdded_datetime

    private LocalDateTime updated_datetime; 

    private LocalDateTime deleted_datetime;

    @NotNull
    private Integer added_user; 

    private Integer updated_user;

    private Integer deleted_user;

    @NotNull
    private String quentity;

   
    @ManyToOne
    @JoinColumn(name = "item_id" , referencedColumnName = "id")      //dueto item_id is a fk
    private Item item_id;   //fk type = its class  , reason -->  fk is a instance.
    //item_id--- item is table name , id -- fk wena table eke pk eka
    //this type is Item - reason ORM ekedi fk ekakin enne wenath table ekaka record ekaka

    @ManyToOne
    @JoinColumn(name = "pricerequeststatus_id" , referencedColumnName = "id")      //dueto pricerequeststatus_id is a fk
    private PricerequestStatus pricerequeststatus_id;     //fk type = its class , reason -->  fk is a instance.
    //pricerequeststatus_id --  pricerequeststatus is table name , id -- fk wena table eke pk eka
    //this type is Pricerequeststatus_id - reason ORM ekedi fk ekakin enne wenath table ekaka record ekaka

    @ManyToMany(cascade = CascadeType.MERGE) // we want to access,add,remove,read data has other side.
    @JoinTable(name = "pricerequest_has_supplier", joinColumns = @JoinColumn(name = "pricerequest_id"), inverseJoinColumns = @JoinColumn(name = "supplier_id"))
    private Set<Supplier> pricerequestSupply; // Set damme many nisa<supplier set ekak enna oni

     public Pricerequest (Integer id,Item item_id,LocalDate requiredate,String quentity,PricerequestStatus  
     pricerequeststatus_id){
        this.id = id;       // this.id = id; means "assign the method parameter id to the instance variable id of the class."
        this.item_id = item_id;
        this.requiredate = requiredate;
        this.quentity = quentity; 
        this.pricerequeststatus_id = pricerequeststatus_id;
     }

   
}
