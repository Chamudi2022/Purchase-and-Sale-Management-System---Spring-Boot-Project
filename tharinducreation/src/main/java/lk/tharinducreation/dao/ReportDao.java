package lk.tharinducreation.dao;

import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;

import lk.tharinducreation.entity.Employee;

//JpaRepository is a generic dueto unique to one type
//link class of Report and data types of primary key
public interface ReportDao extends JpaRepository<Employee , Integer> {  
   //write the query
   @Query(value = "SELECT monthname(cp.added_datetime),sum(cp.paidamount) FROM tharinducreation.customerpayment as cp where date(cp.added_datetime) between '2025-04-01' and current_date() group by monthname(cp.added_datetime);",nativeQuery = true)
   String[][]getPaymentByPreviousSixMonth(); //nativeQuery = true  reason --- default support to JPA Query. so if write native query that is mentioned
  
  
   @Query(value = "SELECT i.itemfullname,sum(cihi.quantity) FROM tharinducreation.customerinvoice as ci, tharinducreation.customerinvoice_has_item as cihi ,tharinducreation.item as i where i.id=cihi.item_id and ci.id=cihi.customerinvoice_id and date(ci.added_datetime) between '2025-01-01' and current_date() group by i.id;",nativeQuery = true)
   String[][] getAllItemSalesByPreviousSixMonth(); //nativeQuery = true  reason --- default support to JPA Query. so if write native query that is mentioned

   //given date range monthly
   @Query(value = "SELECT monthname(cp.added_datetime),sum(cp.paidamount) FROM tharinducreation.customerpayment as cp where date(cp.added_datetime) between ?1 and ?2 group by monthname(cp.added_datetime);",nativeQuery = true)
   String[][]getPaymentBySdEdMonthly(String startdate , String enddate); //nativeQuery = true  reason --- default support to JPA Query. so if write native query that is mentioned

   //given date range weekly
   @Query(value = "SELECT week(cp.added_datetime),sum(cp.paidamount) FROM tharinducreation.customerpayment as cp where date(cp.added_datetime) between ?1 and ?2 group by week(cp.added_datetime);",nativeQuery = true)
   String[][]getPaymentBySdEdWeekly(String startdate , String enddate); //nativeQuery = true  reason --- default support to JPA Query. so if write native query that is mentioned

   //using customer invoice and customerinvoiceHasItem table 2ka use karanwa. report for roq
  @Query(value ="SELECT monthname(ci.added_datetime),sum(cihi.quantity) FROM tharinducreation.customerinvoice as ci, tharinducreation.customerinvoice_has_item as cihi ,tharinducreation.item as i where i.id=cihi.item_id and ci.id=cihi.customerinvoice_id and date(ci.added_datetime) between ?2 and ?3 and i.id=?1 group by monthname(ci.added_datetime);",nativeQuery=true)
  String[][]getSaleReportByItemSDEDMonthly(Integer item, String startdate , String enddate);

  


}
