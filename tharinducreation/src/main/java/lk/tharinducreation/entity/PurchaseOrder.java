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

@Entity // this class generate as an entity class and mapping with this table
@Table(name = "purchaseorder") // mapping with table of purchaseorder in db
@Data // generate getters , setters , toString
@AllArgsConstructor // all argument constructer
@NoArgsConstructor // default/empty constructer
public class PurchaseOrder {

    @Id // primary key
    @GeneratedValue(strategy = GenerationType.IDENTITY) // auto increment AI
    private Integer id;

    @Column(name = "purchaseorderno", unique = true) // can't pass duplicate values
    @Length(max = 8)
    @NotNull
    private String purchaseorderno;

    @NotNull
    private LocalDate requiredate;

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
    private BigDecimal totalamount;

    @ManyToOne
    @JoinColumn(name = "supplier_id", referencedColumnName = "id") // dueto supplier_id is a fk
    private Supplier supplier_id; // fk type = its class , reason --> fk is a instance.
    // supplier_id -- supplier is table name , id -- fk wena table eke pk eka
    // this type is Supplier - reason ORM ekedi fk ekakin enne wenath table ekaka record ekaka

    @ManyToOne
    @JoinColumn(name = "purchaseorderstatus_id", referencedColumnName = "id") // dueto purchaseorderstatus_id is a fk
    private PurchaseOrderStatus purchaseorderstatus_id; // fk type = its class , reason --> fk is a instance.
    // purchaseorderstatus_id -- purchaseorderstatus is table name , id -- fk wena table eke pk eka
    // this type is PurchaseOrderstatus  - reason ORM ekedi fk ekakin enne wenath table ekaka record ekaka

    //purchaseorder.purchaseorderHasItemList = new Array(); ---- purchaseorderHasItemList me list eka methana define kare
   //purchaseorder and purchaseorder_has_item === one to many , inner form eke data read kirima , inner form eke data remove kirima
   @OneToMany(mappedBy = "purchaseorder_id" , cascade = CascadeType.ALL , orphanRemoval = true)    //main side eke fk ekath samaga map wenne
   private List<PurchaseOrderHasItem>purchaseOrderHasItemList;

   

}
