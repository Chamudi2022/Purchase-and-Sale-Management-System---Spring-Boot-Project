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
@Table(name = "customerpayment") // mapping with table of customerpayment in db
@Data // generate getters , setters , toString
@AllArgsConstructor // all argument constructer
@NoArgsConstructor // default/empty constructer
public class CustomerPayment {

    @Id // primary key
    @GeneratedValue(strategy = GenerationType.IDENTITY) // auto increment AI
    private Integer id;

    @Column(name = "customerpaymentno", unique = true) // can't pass duplicate values
    @Length(max = 8)
    @NotNull
    private String customerpaymentno;

    @NotNull
    private BigDecimal invoiceamount;

    @NotNull
    private BigDecimal paidamount;

    @NotNull
    private BigDecimal balanceamount;

    // private String note;

    @NotNull
    private LocalDateTime added_datetime;

    @NotNull
    private Integer added_user;

    @Column(name = "transfer_no", unique = true) // can't pass duplicate values
    private Integer transfer_no;

    private LocalDateTime transfer_datetime;

    @Column(name = "deposit_no", unique = true) // can't pass duplicate values
    private Integer deposit_no;

    private LocalDateTime deposit_datetime;

    @Column(name = "check_no", unique = true) // can't pass duplicate values
    private Integer check_no;

    private LocalDate check_date;
    
    @ManyToOne
    @JoinColumn(name = "customerpaymentstatus_id", referencedColumnName = "id") // dueto customerpaymentstatus_id is a fk
    private CustomerPaymentStatus customerpaymentstatus_id; // fk type = its class , reason --> fk is a instance.
    // customerpaymentstatus_id -- customerpaymentstatus_id is table name , id -- fk wena table eke pk eka
    // this type is CustomerPaymentStatus - reason ORM ekedi fk ekakin enne wenath table ekaka
    // record ekaka

    @ManyToOne
    @JoinColumn(name = "customerinvoice_id", referencedColumnName = "id") // dueto customerinvoice_id is a fk    
    private CustomerInvoice customerinvoice_id; // fk type = its class , reason --> fk is a instance.     
    // customerinvoice_id -- customerinvoice_id is table name , id -- fk wena table eke pk eka
    // this type is CustomerInvoice - reason ORM ekedi fk ekakin enne wenath table ekaka
    // record ekaka

    @ManyToOne
    @JoinColumn(name = "customerpaymethod_id", referencedColumnName = "id") // dueto customerpaymethod_id is a fk    
    private CustomerPayMethod customerpaymethod_id; // fk type = its class , reason --> fk is a instance.     
    // customerpaymethod_id -- customerpaymethod_id is table name , id -- fk wena table eke pk eka
    // this type is CustomerPayMethod - reason ORM ekedi fk ekakin enne wenath table ekaka
    // record ekaka

   
    public CustomerPayment(Integer id, String customerpaymentno, BigDecimal paidamount, BigDecimal balanceamount, CustomerPaymentStatus customerpaymentstatus_id){
                        this.id = id;       // this.id = id; means "assign the method parameter id to the instance variable id of the class."
                        this.customerpaymentno = customerpaymentno;
                        this.paidamount = paidamount;
                        this.balanceamount = balanceamount;
                        this.customerpaymentstatus_id = customerpaymentstatus_id;
                    
    }

    //customerpayments wala columns siyalla genne nathiwa selected items witharak ganimata new customerpayment() lesa constructer ekak use kara CustomerPaymentDao.java wala. mema constructor eka CustomerPayment.java wala define kara
    public CustomerPayment(Integer id, String customerpaymentno, CustomerInvoice customerinvoice_id ,BigDecimal totalamount){
        this.id = id;       // this.id = id; means "assign the method parameter id to the instance variable id of the class."
        this.customerpaymentno = customerpaymentno;
        this.customerinvoice_id = customerinvoice_id;
        //browser eke url eken search karama me coloumns tikai ehi values witharai enne.
     
}

   

}
