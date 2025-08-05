package lk.tharinducreation.entity;

import java.math.BigDecimal;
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

@Entity // this class generate as an entity class and mapping with this table
@Table(name = "pricelist") // mapping with table of pricelist in db
@Data // generate getters , setters , toString
@AllArgsConstructor // all argument constructer
@NoArgsConstructor // default/empty constructer
public class PriceList {

    @Id // primary key
    @GeneratedValue(strategy = GenerationType.IDENTITY) // auto increment AI
    private Integer id;

    @Column(name = "pricelistno", unique = true) // can't pass duplicate values
    @Length(max = 8)
    @NotNull
    private String pricelistno;

    @NotNull
    private LocalDate validdate;

    @NotNull
    private LocalDate recceivedate;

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
    private BigDecimal unitprice;

    @NotNull
    private BigDecimal quantity;

    @NotNull
    private BigDecimal lastprice;

    @ManyToOne
    @JoinColumn(name = "supplier_id", referencedColumnName = "id") // dueto supplier_id is a fk
    private Supplier supplier_id; // fk type = its class , reason --> fk is a instance.
    // supplier_id -- supplier is table name , id -- fk wena table eke pk eka
    // this type is Supplier- reason ORM ekedi fk ekakin enne wenath table ekaka record ekaka

    @ManyToOne
    @JoinColumn(name = "pricerequest_id", referencedColumnName = "id") // dueto pricerequest_id is a fk
    private Pricerequest pricerequest_id; // fk type = its class , reason --> fk is a instance.
    // pricerequest_id -- pricerequest is table name , id -- fk wena table eke pk eka
    // this type is Pricerequest - reason ORM ekedi fk ekakin enne wenath table ekaka record ekaka

    @ManyToOne
    @JoinColumn(name = "priceliststatus_id", referencedColumnName = "id") // dueto priceliststatus_id is a fk
    private PriceListStatus priceliststatus_id; // fk type = its class , reason --> fk is a instance.
    // priceliststatus_id -- pricerequeststatus is table name , id -- fk wena table eke pk eka
    // this type is  PricelistStatus - reason ORM ekedi fk ekakin enne wenath table ekaka record ekaka

    @ManyToOne
    @JoinColumn(name = "item_id", referencedColumnName = "id") // dueto item_id is a fk
    private Item item_id; // fk type = its class , reason --> fk is a instance.
    // item_id -- item is table name , id -- fk wena table eke pk eka
    // this type is Item - reason ORM ekedi fk ekakin enne wenath table ekaka record ekaka


}
