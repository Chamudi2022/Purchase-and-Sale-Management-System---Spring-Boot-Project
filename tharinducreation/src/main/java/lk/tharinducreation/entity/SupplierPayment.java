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
@Table(name = "supplierpayment") // mapping with table of supplierpayment in db
@Data // generate getters , setters , toString
@AllArgsConstructor // all argument constructer
@NoArgsConstructor // default/empty constructer
public class SupplierPayment {

    @Id // primary key
    @GeneratedValue(strategy = GenerationType.IDENTITY) // auto increment AI
    private Integer id;

    @Column(name = "paymentdetailsno", unique = true) // can't pass duplicate values
    @Length(max = 8)
    @NotNull
    private String paymentdetailsno;

    @NotNull
    private BigDecimal totalamount;

    @NotNull
    private BigDecimal paidamount;

    @NotNull
    private BigDecimal balanceamount;

    // private String note;

    @NotNull
    private LocalDateTime added_datetime;

    @NotNull
    private Integer added_user;

    private String chequeno; 

    private LocalDate chequedate; 

    private LocalDateTime tranferdatetime; 

    private String tranferno;

    private String deposit_no; 

    private LocalDateTime deposit_datetime;
    
    @ManyToOne
    @JoinColumn(name = "supplierpaymentstatus_id", referencedColumnName = "id") // dueto supplierpaymentstatus_id is a fk
    private SupplierPaymentStatus supplierpaymentstatus_id; // fk type = its class , reason --> fk is a instance.
    // supplierpaymentstatus_id -- supplierpaymentstatus_id is table name , id -- fk wena table eke pk eka
    // this type is SupplierPaymentStatus - reason ORM ekedi fk ekakin enne wenath table ekaka
    // record ekaka

    @ManyToOne
    @JoinColumn(name = "supplier_id", referencedColumnName = "id") // dueto supplier_id is a fk    
    private Supplier supplier_id; // fk type = its class , reason --> fk is a instance.     
    // supplier_id -- supplier_id is table name , id -- fk wena table eke pk eka
    // this type is SupplierPaymentSupplier - reason ORM ekedi fk ekakin enne wenath table ekaka
    // record ekaka

    @ManyToOne
    @JoinColumn(name = "grn_id", referencedColumnName = "id") // dueto grn_id is a fk
    private Grn grn_id; // fk type = its class , reason --> fk is a instance.
    //grn_id -- grn_id is table name , id -- fk wena table eke pk eka
    // this type is SupplierPaymentGrn - reason ORM ekedi fk ekakin enne wenath table ekaka
    // record ekaka

    @ManyToOne
    @JoinColumn(name = "supplierpaymethod_id", referencedColumnName = "id") // dueto grn_id is a fk
    private SupplierPayment supplierpaymethod_id; // fk type = its class , reason --> fk is a instance.
    //supplierpaymethod_id -- supplierpaymethod_id is table name , id -- fk wena table eke pk eka
    // this type is SupplierPaymentSupplierPayMethod - reason ORM ekedi fk ekakin enne wenath table ekaka
    // record ekaka
    
    public SupplierPayment(Integer id, String paymentdetailsno, Supplier supplier_id, BigDecimal totalamount, BigDecimal paidamount, BigDecimal balanceamount, SupplierPaymentStatus supplierpaymentstatus_id){
                        this.id = id;       // this.id = id; means "assign the method parameter id to the instance variable id of the class."
                        this.paymentdetailsno = paymentdetailsno;
                        this.supplier_id = supplier_id;
                        this.totalamount = totalamount; 
                        this.paidamount = paidamount;
                        this.balanceamount = balanceamount;
                        this.supplierpaymentstatus_id = supplierpaymentstatus_id;
                    
    }

    //supplierpayments wala columns siyalla genne nathiwa selected items witharak ganimata new supplierpayment() lesa constructer ekak use kara SupplierPaymentDao.java wala. mema constructor eka SupplierPayment.java wala define kara
    public SupplierPayment(Integer id, String paymentdetailsno, Supplier supplier_id ,BigDecimal totalamount){
        this.id = id;       // this.id = id; means "assign the method parameter id to the instance variable id of the class."
        this.paymentdetailsno = paymentdetailsno;
        this.supplier_id = supplier_id;
        this.totalamount = totalamount;
     //browser eke url eken search karama me coloumns tikai ehi values witharai enne.
     
}

   

}
