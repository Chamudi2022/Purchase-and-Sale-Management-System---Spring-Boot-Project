package lk.tharinducreation.entity;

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

@Entity // this class generate as an entity class and mapping with this table
@Table(name = "delivery") // mapping with table of delivery in db
@Data // generate getters , setters , toString
@AllArgsConstructor // all argument constructer
@NoArgsConstructor // default/empty constructer
public class Delivery {

    @Id // primary key
    @GeneratedValue(strategy = GenerationType.IDENTITY) // auto increment AI
    private Integer id;

    @Column(name = "deliveryno", unique = true) // can't pass duplicate values
    @Length(max = 8)
    @NotNull
    private String deliveryno;

    @NotNull
    private LocalDate deliverydate;

    private String note;

    @NotNull
    private LocalDateTime added_datetime;

    private LocalDateTime updated_datetime;

    private LocalDateTime deleted_datetime;

    @NotNull
    private Integer added_user;

    private Integer updated_user;

    private Integer deleted_user;

    @ManyToOne
    @JoinColumn(name = "deliverystatus_id", referencedColumnName = "id") // dueto deliverystatus_id is a fk
    private DeliveryStatus deliverystatus_id; // fk type = its class , reason --> fk is a instance.
    // deliverystatus_id -- deliverystatus is table name , id -- fk wena table eke pk eka
    // this type is DeliveryStatus  - reason ORM ekedi fk ekakin enne wenath table ekaka record ekaka

    @ManyToOne
    @JoinColumn(name = "vehicle_id", referencedColumnName = "id") // dueto vehicle_id is a fk
    private Vechicle vehicle_id; // fk type = its class , reason --> fk is a instance.
    // vehicle_id -- vehicle is table name , id -- fk wena table eke pk eka
    // this type is Vehicle  - reason ORM ekedi fk ekakin enne wenath table ekaka record ekaka
    

   //delivery.deliveryHasCustomerInvoiceList = new Array(); ---- deliveryHasCustomerInvoiceList me list eka methana define kare
   //delivery and delivery_has_customerinvoice === one to many , inner form eke data read kirima , inner form eke data remove kirima
   @OneToMany(mappedBy = "delivery_id" , cascade = CascadeType.ALL , orphanRemoval = true)    //main side eke fk ekath samaga map wenne
   private List<DeliveryHasCustomerInvoice>deliveryHasCustomerInvoiceList; 

   



}
