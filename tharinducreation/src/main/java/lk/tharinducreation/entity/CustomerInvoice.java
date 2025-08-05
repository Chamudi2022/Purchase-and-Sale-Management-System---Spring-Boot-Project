package lk.tharinducreation.entity;

import java.math.BigDecimal;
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
@Table(name = "customerinvoice") // mapping with table of customerinvoice in db
@Data // generate getters , setters , toString
@AllArgsConstructor // all argument constructer
@NoArgsConstructor // default/empty constructer
public class CustomerInvoice {

    @Id // primary key
    @GeneratedValue(strategy = GenerationType.IDENTITY) // auto increment AI
    private Integer id;

    @Column(name = "customerinvoiceno", unique = true) // can't pass duplicate values
    @Length(max = 8)
    @NotNull
    private String customerinvoiceno;

    // private String note;

    @NotNull
    private LocalDateTime added_datetime;

    @NotNull
    private Integer added_user;

    @NotNull
    private BigDecimal totalprice;

    private BigDecimal discountamount;

    @NotNull
    private BigDecimal netamount;

    @NotNull
    private BigDecimal paidamount;


    @ManyToOne
    @JoinColumn(name = "customerinvoicestatus_id", referencedColumnName = "id") // dueto customerinvoicestatus_id is a fk
    private CustomerInvoiceStatus customerinvoicestatus_id; // fk type = its class , reason --> fk is a instance.
    // customerinvoicestatus_id -- customerinvoicestatus is table name , id -- fk wena table eke pk eka
    // this type is CustomerInvoiceStatus - reason ORM ekedi fk ekakin enne wenath table ekaka
    // record ekaka

    @ManyToOne
    @JoinColumn(name = "customerorder_id", referencedColumnName = "id") // dueto customerorder_id is a fk
    private CustomerOrder customerorder_id; // fk type = its class , reason --> fk is a instance.
    // customerorder_id -- customerorder is table name , id -- fk wena table eke pk
    // eka
    // this type is CustomerOrder - reason ORM ekedi fk ekakin enne wenath table
    // ekaka record ekaka

    // customerinvoice.customerinvoiceHasItemList = new Array(); ---- customerinvoiceHasItemList me list eka methana
    // define kare
    // grn and customerinvoice_has_item === one to many , inner form eke data read kirima ,
    // inner form eke data remove kirima
    @OneToMany(mappedBy = "customerinvoice_id", cascade = CascadeType.ALL, orphanRemoval = true) // main side eke fk ekath samaga
                                                                                     // map wenne
    private List<CustomerinvoiceHasItem> customerinvoiceHasItemList;

}
