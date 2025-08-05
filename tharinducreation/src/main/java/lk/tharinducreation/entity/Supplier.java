package lk.tharinducreation.entity;

import java.math.BigDecimal;
import java.time.LocalDateTime;
import java.util.Set;

import org.hibernate.validator.constraints.Length;

import jakarta.persistence.CascadeType;
import jakarta.persistence.Column;
import jakarta.persistence.Entity;
import jakarta.persistence.GeneratedValue;
import jakarta.persistence.GenerationType;
import jakarta.persistence.Id;
import jakarta.persistence.JoinColumn;
import jakarta.persistence.JoinTable;
import jakarta.persistence.ManyToMany;
import jakarta.persistence.ManyToOne;
import jakarta.persistence.Table;
import jakarta.validation.constraints.NotNull;
import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

@Entity // this class generate as an entity class and mapping with this table
@Table(name = "supplier") // mapping with table of supplier in db
@Data // generate getters , setters , toString
@AllArgsConstructor // all argument constructer
@NoArgsConstructor // default/empty constructer
public class Supplier {

    @Id // primary key
    @GeneratedValue(strategy = GenerationType.IDENTITY) // auto increment AI
    private Integer id;

    @Column(name = "supplierno", unique = true) // can't pass duplicate values
    @Length(max = 8)
    @NotNull
    private String supplierno;

    @Column(name = "buisnessregistrationno", unique = true) // can't pass duplicate values
    private String buisnessregistrationno;

    @NotNull
    private String name;

    @NotNull
    @Column(name = "email", unique = true) // can't pass duplicate values
    private String email;

    @NotNull
    @Length(max = 10)
    private String mobileno;

    @Length(max = 10)
    private String landno;

    @NotNull
    private String address;

    private String note;

    @NotNull
    private LocalDateTime added_datetime;

    private LocalDateTime updated_datetime;

    private LocalDateTime deleted_datetime;

    @NotNull
    private Integer added_user;

    private Integer updated_user;

    private Integer deleted_user;

    @NotNull
    private String bankname;

    @NotNull
    private String bankbranchname;

    @NotNull
    private String bankaccountnumber;

    @NotNull
    private String holdername;

    @NotNull
    private BigDecimal creaditamount;

    @NotNull
    private BigDecimal ariaseamount;

    @ManyToOne
    @JoinColumn(name = "supplierstatus_id", referencedColumnName = "id") // dueto supplierstatus_id is a fk
    private SupplierStatus supplierstatus_id; // fk type = its class , reason --> fk is a instance.
    // supplierstatus_id -- supplierstatus is table name , id -- fk wena table eke
    // pk eka
    // this type is SupplierStatus - reason ORM ekedi fk ekakin enne wenath table
    // ekaka record ekaka

    @ManyToMany(cascade = CascadeType.REMOVE) // we want to access,add,remove,read data has other side.
    @JoinTable(name = "supplier_has_item", joinColumns = @JoinColumn(name = "supplier_id"), inverseJoinColumns = @JoinColumn(name = "item_id"))
    private Set<Item> supplyItems; // Set damme many nisa<item set ekak enna oni>

    public Supplier (Integer id, String name, String email,String mobileno,BigDecimal creaditamount, BigDecimal ariaseamount, SupplierStatus supplierstatus_id){
        this.id = id;       // this.id = id; means "assign the method parameter id to the instance variable id of the class."
        this.name = name;
        this.mobileno = mobileno;
        this.creaditamount = creaditamount; 
        this.ariaseamount = ariaseamount;
        this.supplierstatus_id = supplierstatus_id;
 }

        //supplier wala columns siyalla genne nathiwa selected suppliersla witharak ganimata new item() lesa constructer ekak use kara SupplierDao.java wala. mema constructor eka Supplier.java wala define kara
        public Supplier(Integer id, String name, String supplierno, String email){
            this.id = id;       // this.id = id; means "assign the method parameter id to the instance variable id of the class."
            this.name = name;
            this.supplierno = supplierno;
            this.email = email;
         
    }
}
