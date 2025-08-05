package lk.tharinducreation.entity;

import jakarta.persistence.Entity;
import jakarta.persistence.Id;
import jakarta.persistence.JoinColumn;
import jakarta.persistence.ManyToOne;
import jakarta.persistence.Table;
import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

@Entity // this class generate as an entity class and mapping with this table
@Table(name = "supplier_has_item") // mapping with table of supplier_has_item in db
@Data // generate getters , setters , toString
@AllArgsConstructor // all argument constructer
@NoArgsConstructor // default/empty constructer
public class SupplierHasItem {


    
    @Id // primary key (@Id damme Pk 2ken hadila thiyenne composite primary key ekak nisa)
    @ManyToOne
    @JoinColumn(name = "item_id", referencedColumnName = "id") // dueto item_id is a fk    
    private Item item_id; // fk type = its class , reason --> fk is a instance.     
    // item_id -- item_id is table name , id -- fk wena table eke pk eka
    // this type is Item - reason ORM ekedi fk ekakin enne wenath table ekaka
    // record ekaka

    
    @Id // primary key (@Id damme Pk 2ken hadila thiyenne composite primary key ekak nisa)
    @ManyToOne
    @JoinColumn(name = "supplier_id", referencedColumnName = "id") // dueto supplier_id is a fk
    private Supplier supplier_id; // fk type = its class , reason --> fk is a instance.
    // supplier_id -- supplier_id is table name , id -- fk wena table eke pk eka
    // this type is Supplier - reason ORM ekedi fk ekakin enne wenath table ekaka
    // record ekaka

}
