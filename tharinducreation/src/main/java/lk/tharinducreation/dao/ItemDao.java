package lk.tharinducreation.dao;

import java.util.List;

import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;

import lk.tharinducreation.entity.Item;


//JpaRepository is a generic dueto unique to one type
//link class of item and data types of primary key
public interface ItemDao extends JpaRepository<Item,Integer> {
   //write the query
  @Query(value = "SELECT coalesce(concat('I',lpad(substring(max(i.itemno),2) + 1 , 7 , 0)),'I0000001') FROM tharinducreation.item as i;", nativeQuery = true) //nativeQuery = true  reason --- default support to JPA Query. so if write native query that is mentioned
  //query output is string type 
  String getNextItemNo(); //@Query eke thiyena output eka getNextEmpNo function's bodyata auto watenawa
  //Dao interface ekak nisa method define karanna puluwan bodya nathiwa


  //i means object , new Item - take only selected columns so, called the constructor , columns are orderd by descending
  @Query("select new Item(i.id,i.itemno,i.itemfullname,i.purchaseprice,i.saleprice,i.rop,i.itemstatus_id)from Item i order by i.id desc")
  List<Item>findAll();

  @Query("select i from Item i where i.itemfullname=?1")
  Item getByItemFullName(String itemfullname);

  
  //yam supplier kenek supplier nokarana items genwiima
  //supplier supply karana items supplier_has_item eke thiyenawa. siyaluma items item table eke thiyenawa

  //supplier supply nokarana items genwaganimata supplier_has_item use karanna wenawa. emanisa supplier_has_item table ekata queryak liyanna wenawa. enis eke entitya (SupplierHasItem.java) create kara yuthui

  //select karagannawa i, Item table eken. inna baha Item eke id eka(not in) select karanna oni shi gen (shi yanu SupplierHasItem) shi ge thiyena item eke primary key eka. meke illaganne SupplierHasItem table eken. 
  //shi ge thiyena supplier id eketh primary key eka samana wiya yuthui given supplierid ekata. reason is asscociation eke thiyena siyalla objects. emanisa directly samana karanna baha emanis pk eka gannawa.
  @Query("select i from Item i where i.id not in (select shi.item_id.id from SupplierHasItem shi where shi.supplier_id.id=?1)")
  List<Item> getListWithoutSupply(Integer supplierid);
  //supplier wa select karama ema supplier supply nokarana items witharak item drop down eke penwimata me querya liwwe.


  //select karagannawa i, Item table eken. Item eke id eka inna oni(in) shi eken genna ganna oni (shi yanu SupplierHasItem) shi ge thiyena item eke primary key eka. meke illaganne SupplierHasItem table eken. 
  //shi ge thiyena supplier id eketh primary key eka samana wiya yuthui given supplierid ekata. reason is asscociation eke thiyena siyalla objects. emanisa directly samana karanna baha emanisa pk eka gannawa.

  //items wala columns siyalla genne nathiwa selected items witharak browserayata ganimata new item() lesa constructer ekak use karanna. mema constructor eka item.java wala define karagatha yuthi
  @Query("select new Item(i.id,i.itemtype,i.itemno,i.purchaseprice) i from Item i where i.id in (select shi.item_id.id from SupplierHasItem shi where shi.supplier_id.id=?1)")
  List<Item> getListWithSupply(Integer supplierid);
  //purchaseorder ekedi supplier wa select karama ema supplier supply karana items witharak item drop down eke penwimata me querya liwwe. browseraye test kirimedi id,name,itemno,purchaseprice wala value samaga enawa. anith attributes wala null pass wima nathi kirimata Item.java wala  

  //purchaseorder.js wala buttonPurchaseorderInnerEdit athule thiyena /item/list hadima
  // item/list list eken karanne awashya data witharak genwima
  @Query("select new Item(i.id,i.itemtype,i.itemno,i.purchaseprice) i from Item i where i.itemstatus_id.id=1")
  List<Item> getItemList();

  // //Customer invoice form eke customer order click karama customer order ekata adala item eka enna oni
  // @Query(value = "SELECT i.itemfullname FROM tharinducreation.item as i where id in(SELECT cohi.item_id FROM tharinducreation.customerorder_has_item as cohi);",nativeQuery = true)
  // List<Item>getItemListByCustomerOrder();

  @Query(value = "SELECT i.itemfullname FROM tharinducreation.item as i where i.id in(SELECT cohi.item_id FROM tharinducreation.customerorder_has_item as cohi where id in(SELECT co.customer_id FROM tharinducreation.customerorder as co));",nativeQuery = true)
  List<Item>getItemWithPurchaseOrder();
  



}

