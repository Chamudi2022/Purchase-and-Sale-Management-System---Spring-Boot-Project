package lk.tharinducreation.entity;

import java.math.BigDecimal;

import com.fasterxml.jackson.annotation.JsonIgnore;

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
@Table(name = "customerorder_has_item") // mapping with table of customerorder_has_item in db
@Data // generate getters , setters , toString
@AllArgsConstructor // all argument constructer
@NoArgsConstructor // default/empty constructer
public class CustomerOrderHasItem {

    @Id // primary key
    @GeneratedValue(strategy = GenerationType.IDENTITY) // auto increment AI
    private Integer id;

    @NotNull
    private BigDecimal unitprice;

    @NotNull
    private BigDecimal quantity;

    @NotNull
    private BigDecimal lineprice;

    @ManyToOne
    @JoinColumn(name = "item_id", referencedColumnName = "id") // dueto item_id is a fk
    private Item item_id; // fk type = its class , reason --> fk is a instance.
    // item_id -- item is table name , id -- fk wena table eke pk eka
    // this type is Item - reason ORM ekedi fk ekakin enne wenath table ekaka record
    // ekaka

    @ManyToOne
    @JoinColumn(name = "customerorder_id", referencedColumnName = "id") // dueto customerorder_id is a fk
    @JsonIgnore // block reading property
    private CustomerOrder customerorder_id;

    // customereorder object eka athule list ekak thiyenawa. mema list ekata enne
    // asscociation eke objects.
    // asscociation object eka athule nawatha thiyenawa. enam methana yanne
    // recursion ekak. emanisa data load karanne naha. mesadaha accosiation eke self
    // side eka read kirima stop kara yuthui.enam recursion eka break kara yuthui.
    // enam accosiation eken customerorder ekata yaama block kirima. (customerorder
    // object eka read karala list eke 1st object eka read karala association object
    // eke properties read karanawa methandi customerorder fk eka hambawenawa
    // nawatha customerorder ekata yanawa)
    // recurison eka stop kirimata customerorder fk eka read kirima stop kala
    // yuthui.    @JsonIgnore // block reading property


    //customerorder_id Not Null nisa eya bock karala save karanna baha. emanisa customerOrderController.java wala insert eke foreach loop ekak liyanawa.
}
