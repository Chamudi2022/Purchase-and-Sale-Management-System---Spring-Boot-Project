package lk.tharinducreation.entity;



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


@Entity  // this class generate as an entity class and mapping with this table
@Table(name = "privilage")  // mapping with table of privilage in db
@Data //generate getters , setters , toString
@AllArgsConstructor  //all argument constructer
@NoArgsConstructor  //default/empty constructer
public class Privilage {

    @Id  // primary key
    @GeneratedValue(strategy = GenerationType.IDENTITY)  //auto increment AI     
    private Integer id; 
  
    @NotNull  
    private Boolean privi_select; 
    @NotNull 
    private Boolean privi_insert; 
    @NotNull 
    private Boolean privi_update; 
    @NotNull 
    private Boolean privi_delete; 
    


    @ManyToOne
    @JoinColumn(name = "role_id" , referencedColumnName = "id")   //dueto role_id is a fk
    private Role role_id;    //fk type = its class  , reason -->  fk is a instance.
    //this type is Role - reason ORM ekedi fk ekakin enne wenath table ekaka record ekaka
    
    @ManyToOne
    @JoinColumn(name = "privilagemodule_id" , referencedColumnName = "id")  //dueto module_id is a fk
    private PrivilageModule privilagemodule_id;   //fk type = its class  , reason -->  fk is a instance.
     //this type is Module - reason ORM ekedi fk ekakin enne wenath table ekaka record ekaka
    
}
