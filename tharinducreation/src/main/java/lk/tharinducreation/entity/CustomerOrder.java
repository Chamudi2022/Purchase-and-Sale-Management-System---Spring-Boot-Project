package lk.tharinducreation.entity;

import java.math.BigDecimal;
import java.time.LocalDate;
import java.time.LocalDateTime;
import java.util.List;

import org.hibernate.validator.constraints.Length;

import jakarta.persistence.CascadeType;
import jakarta.persistence.Column;
import jakarta.persistence.Entity;
import jakarta.persistence.GeneratedValue;
import jakarta.persistence.GenerationType;
import jakarta.persistence.Id;
import jakarta.persistence.JoinColumn;
import jakarta.persistence.ManyToOne;
import jakarta.persistence.OneToMany;
import jakarta.persistence.Table;
import jakarta.validation.constraints.NotNull;
import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

@Entity   // this class generate as an entity class and mapping with this table
@Table(name = "customerorder")  // mapping with table of customerorder in db
@Data  //generate getters , setters , toString
@AllArgsConstructor  //all argument constructer
@NoArgsConstructor  //default/empty constructer
public class CustomerOrder {

    @Id  // primary key
    @GeneratedValue(strategy = GenerationType.IDENTITY)  //auto increment   AI     
    private Integer id;

    @Column(name = "customerorderno" , unique = true)  //can't pass duplicate values
    @Length(max = 8)
    @NotNull
    private String customerorderno; 

    @NotNull
    private LocalDate requireddate; 

    // @NotNull
    // private String deliveryname;

    // @NotNull
    // private String deliveryaddress;

    @Length(max = 10)
    private String landno;

    @NotNull
    @Length(max = 10)    
    private String mobileno;

    @NotNull
    private BigDecimal totalamount;

    // private String note; 

    @NotNull
    private LocalDateTime added_datetime;
    //setter method ekak thamai setAdded_datetime

    private LocalDateTime updated_datetime; 

    private LocalDateTime deleted_datetime;

    @NotNull
    private Integer added_user; 

    private Integer updated_user;

    private Integer deleted_user;


    @ManyToOne
    @JoinColumn(name = "customerorderstatus_id" , referencedColumnName = "id")      //dueto customerorderstatus_id is a fk
    private CustomerOrderStatus customerorderstatus_id;     //fk type = its class , reason -->  fk is a instance.
    //customerorderstatus_id --  customerorderstatus is table name , id -- fk wena table eke pk eka
    //this type is CustomerOrderstatus - reason ORM ekedi fk ekakin enne wenath table ekaka record ekaka

   @ManyToOne
   @JoinColumn(name = "customer_id" , referencedColumnName = "id")      //dueto customerorderstatus_id is a fk
   private Customer customer_id;     //fk type = its class , reason -->  fk is a instance.
   //customer_id --  customer is table name , id -- fk wena table eke pk eka
   //this type is Customer - reason ORM ekedi fk ekakin enne wenath table ekaka record ekaka   

   @ManyToOne
   @JoinColumn(name = "customerpaytype_id" , referencedColumnName = "id")      //dueto customerpaytype_id is a fk
   private CustomerPayType customerpaytype_id;     //fk type = its class , reason -->  fk is a instance.
   //customerpaytype_id --  customerpaytype is table name , id -- fk wena table eke pk eka
   //this type is Customerpaytype - reason ORM ekedi fk ekakin enne wenath table ekaka record ekaka     

   //customerorder.customerorderHasItemList = new Array(); ---- customerorderHasItemList me list eka methana define kare
   //customerorder and customerorder_has_item === one to many , inner form eke data read kirima , inner form eke data remove kirima
   @OneToMany(mappedBy = "customerorder_id" , cascade = CascadeType.ALL , orphanRemoval = true)    //main side eke fk ekath samaga map wenne
   private List<CustomerOrderHasItem>customerorderHasItemList;  
}


