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
@Table(name = "grn") // mapping with table of grn in db
@Data // generate getters , setters , toString
@AllArgsConstructor // all argument constructer
@NoArgsConstructor // default/empty constructer
public class Grn {

    @Id // primary key
    @GeneratedValue(strategy = GenerationType.IDENTITY) // auto increment AI
    private Integer id;

    @Column(name = "grnno", unique = true) // can't pass duplicate values
    @Length(max = 8)
    @NotNull
    private String grnno;

    @Column(name = "supplierinvoiceno", unique = true) // can't pass duplicate values
    @Length(max = 8)
    @NotNull
    private String supplierinvoiceno;

    // private String note;

    @NotNull
    private LocalDateTime added_datetime;

    @NotNull
    private Integer added_user;

    @NotNull
    private BigDecimal totalamount;

    private BigDecimal discountrate;

    private BigDecimal netamount;

    @NotNull
    private LocalDate recievedate;

    @ManyToOne
    @JoinColumn(name = "supplier_id", referencedColumnName = "id") // dueto supplier_id is a fk
    private Supplier supplier_id; // fk type = its class , reason --> fk is a instance.
    // supplier_id -- supplier is table name , id -- fk wena table eke pk eka
    // this type is Supplier - reason ORM ekedi fk ekakin enne wenath table ekaka record ekaka

    @ManyToOne
    @JoinColumn(name = "grnstatus_id", referencedColumnName = "id") // dueto grnstatus_id is a fk
    private GrnStatus grnstatus_id; // fk type = its class , reason --> fk is a instance.
    // grnstatus_id -- grnstatus is table name , id -- fk wena table eke pk eka
    // this type is GrnStatus  - reason ORM ekedi fk ekakin enne wenath table ekaka record ekaka

    @ManyToOne
    @JoinColumn(name = "purchaseorder_id", referencedColumnName = "id") // dueto purchaseorder_id is a fk
    private PurchaseOrder purchaseorder_id; // fk type = its class , reason --> fk is a instance.
    // purchaseorder_id -- purchaseorder is table name , id -- fk wena table eke pk eka
    // this type is PurchaseOrder  - reason ORM ekedi fk ekakin enne wenath table ekaka record ekaka

   //grn.grnHasItemList = new Array(); ---- grnHasItemList me list eka methana define kare
   //grn and grn_has_item === one to many , inner form eke data read kirima , inner form eke data remove kirima
   @OneToMany(mappedBy = "grn_id" , cascade = CascadeType.ALL , orphanRemoval = true)    //main side eke fk ekath samaga map wenne
   private List<GrnHasItem>grnHasItemList;


}
