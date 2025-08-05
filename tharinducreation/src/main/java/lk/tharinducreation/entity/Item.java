package lk.tharinducreation.entity;

import java.math.BigDecimal;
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
@Table(name = "item") // mapping with table of item in db
@Data // generate getters , setters , toString
@AllArgsConstructor // all argument constructer
@NoArgsConstructor // default/empty constructer


public class Item {

    @Id // primary key
    @GeneratedValue(strategy = GenerationType.IDENTITY) // auto increment AI
    private Integer id;

    @Column(name = "itemno", unique = true) // can't pass duplicate values
    @Length(max = 8)
    @NotNull
    private String itemno;

    @NotNull
    private String itemtype;

    @NotNull
     private String size;

    @NotNull
    private BigDecimal rop;

    @NotNull
    private BigDecimal roq;

    @NotNull
    private BigDecimal purchaseprice;

    @NotNull
    private BigDecimal saleprice;

    @NotNull
    private String profitrate;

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
    private String itemfullname;

    @ManyToOne
    @JoinColumn(name = "itemstatus_id", referencedColumnName = "id") // dueto itemstatus_id is a fk
    private ItemStatus itemstatus_id; // fk type = its class , reason --> fk is a instance.
    // itemstatus_id -- itemstatus_id is table name , id -- fk wena table eke pk eka
    // this type is ItemStatus - reason ORM ekedi fk ekakin enne wenath table ekaka
    // record ekaka

    @ManyToOne
    @JoinColumn(name = "itemcategory_id", referencedColumnName = "id") // dueto itemcategory_id is a fk    
    private ItemCategory itemcategory_id; // fk type = its class , reason --> fk is a instance.     
    // itemcategory_id -- itemcategory_id is table name , id -- fk wena table eke pk eka
    // this type is ItemCategory - reason ORM ekedi fk ekakin enne wenath table ekaka
    // record ekaka

    @ManyToOne
    @JoinColumn(name = "itemmeasuringtype_id", referencedColumnName = "id") // dueto itemmeasuringtype_id is a fk
    private ItemMeasuringType itemmeasuringtype_id; // fk type = its class , reason --> fk is a instance.
    // itemmeasuringtype_id -- itemmeasuringtype_id is table name , id -- fk wena table eke pk eka
    // this type is ItemMeasuringType - reason ORM ekedi fk ekakin enne wenath table ekaka
    // record ekaka

    @ManyToOne
    @JoinColumn(name = "itemunittype_id", referencedColumnName = "id") // dueto itemunittype_id is a fk
    private ItemUnitType itemunittype_id; // fk type = its class , reason --> fk is a instance.
    // itemunittype_id -- itemunittype_id is table name , id -- fk wena table eke pk eka
    // this type is ItemUnitType - reason ORM ekedi fk ekakin enne wenath table ekaka
    // record ekak
    //itemstatus_id is a object. so put data type as object
    
    public Item(Integer id, String itemno, String itemfullname, BigDecimal purchaseprice, BigDecimal saleprice, BigDecimal rop, ItemStatus itemstatus_id){
                        this.id = id;       // this.id = id; means "assign the method parameter id to the instance variable id of the class."
                        this.itemno = itemno;
                        this.itemfullname = itemfullname;
                        this.purchaseprice = purchaseprice;
                        this.saleprice = saleprice; 
                        this.rop = rop;
                        this.itemstatus_id = itemstatus_id;        
    }

    //items wala columns siyalla genne nathiwa selected items witharak ganimata new item() lesa constructer ekak use kara ItemDao.java wala. mema constructor eka item.java wala define kara
    public Item(Integer id, String itemfullname, String itemno, BigDecimal purchaseprice){
        this.id = id;       // this.id = id; means "assign the method parameter id to the instance variable id of the class."
        this.itemfullname = itemfullname;
        this.itemno = itemno;
        this.purchaseprice = purchaseprice;
     
}

}
