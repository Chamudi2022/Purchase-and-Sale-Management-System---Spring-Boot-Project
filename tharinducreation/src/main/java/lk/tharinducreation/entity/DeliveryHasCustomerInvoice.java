package lk.tharinducreation.entity;


import com.fasterxml.jackson.annotation.JsonIgnore;

import jakarta.persistence.Entity;
import jakarta.persistence.GeneratedValue;
import jakarta.persistence.GenerationType;
import jakarta.persistence.Id;
import jakarta.persistence.JoinColumn;
import jakarta.persistence.ManyToOne;
import jakarta.persistence.Table;
import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

@Entity // this class generate as an entity class and mapping with this table
@Table(name = "delivery_has_customerinvoice") // mapping with table of delivery_has_customerinvoice in db
@Data // generate getters , setters , toString
@AllArgsConstructor // all argument constructer
@NoArgsConstructor // default/empty constructer
public class DeliveryHasCustomerInvoice {

    @Id // primary key
    @GeneratedValue(strategy = GenerationType.IDENTITY) // auto increment AI
    private Integer id;


    @ManyToOne
    @JoinColumn(name = "customerinvoice_id", referencedColumnName = "id") // dueto customerinvoice_id is a fk
    private CustomerInvoice customerinvoice_id; // fk type = its class , reason --> fk is a instance.
    // customerinvoice_id -- customerinvoice is table name , id -- fk wena table eke pk eka
    // this type is CustomerInvoice - reason ORM ekedi fk ekakin enne wenath table ekaka record
    // ekaka

    @ManyToOne
    @JoinColumn(name = "delivery_id", referencedColumnName = "id") // dueto delivery_id is a fk
    @JsonIgnore // block reading property
    private Delivery delivery_id;

    // delivery object eka athule list ekak thiyenawa. mema list ekata enne
    // asscociation eke objects.
    // asscociation object eka athule nawatha thiyenawa. enam methana yanne
    // recursion ekak. emanisa data load karanne naha. mesadaha accosiation eke self
    // side eka read kirima stop kara yuthui.enam recursion eka break kara yuthui.
    // enam accosiation eken delivery ekata yaama block kirima. (delivery
    // object eka read karala list eke 1st object eka read karala association object
    // eke properties read karanawa methandi delivery fk eka hambawenawa
    // nawatha delivery ekata yanawa)
    // recurison eka stop kirimata delivery fk eka read kirima stop kala
    // yuthui.    @JsonIgnore // block reading property


    //delivery_id Not Null nisa eya bock karala save karanna baha. emanisa deliveryController.java wala insert eke foreach loop ekak liyanawa.
}
