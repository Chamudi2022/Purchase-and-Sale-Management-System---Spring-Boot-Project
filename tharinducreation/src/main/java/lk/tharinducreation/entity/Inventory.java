package lk.tharinducreation.entity;

import java.math.BigDecimal;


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
@Table(name = "iteminventory")  // mapping with table of customer in db
@Data  //generate getters , setters , toString
@AllArgsConstructor  //all argument constructer
@NoArgsConstructor  //default/empty constructer
public class Inventory {

    @Id  // primary key
    @GeneratedValue(strategy = GenerationType.IDENTITY)  //auto increment   AI     
    private Integer id;


    @NotNull
    private BigDecimal available_qrt;

    @NotNull
    private BigDecimal total_qty;

    @NotNull
    private BigDecimal damage_qty;

    
    @ManyToOne
    @JoinColumn(name = "item_id" , referencedColumnName = "id")      //dueto item_id is a fk
    private Item item_id;   //fk type = its class  , reason -->  fk is a instance.
    //item_id  --- item is table name , id -- fk wena table eke pk eka
    //this type is Designation - reason ORM ekedi fk ekakin enne wenath table ekaka record ekaka


    
}
