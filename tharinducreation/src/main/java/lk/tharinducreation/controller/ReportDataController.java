package lk.tharinducreation.controller;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.RestController;

import lk.tharinducreation.dao.ReportDao;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RequestParam;


// due to run mappping  -- implement karana mapping siyalla servelet container ekata add we
@RestController // need to run mappings
public class ReportDataController {

    // creating an instance privilageDao reason --> returning data using dao.
    @Autowired  // generate instance
    private ReportDao reportDao;

    //request mapping for get item object [URL -- /reportcustomerpayment/bysixmonth ]
    @GetMapping(value = "/reportcustomerpayment/bysixmonth" ,produces = "application/json")
    public String[][]getPaymentReportDateSixMonth(){
          return reportDao.getPaymentByPreviousSixMonth();
    }        

    //request mapping for get item object [URL -- /reportcustomerpayment/bysdedtype?startdate=&enddate=&type=]
    @GetMapping(value = "/reportcustomerpayment/bysdedtype",params = {"startdate","enddate","type"},produces = "application/json")
    public String[][]getPaymentReportDate(@RequestParam("startdate") String startdate, @RequestParam("enddate") String enddate,@RequestParam("type") String type) {

       if (type.equals("weekly")) {
        return reportDao.getPaymentBySdEdWeekly(startdate, enddate);
       }
       if (type.equals("Monthly")) {
        return reportDao.getPaymentBySdEdMonthly(startdate, enddate);
       }
       return null;
    }
    
    //roq/sale report (all items) using customer invoice and customer invoice has item
    //request mapping for get item object [URL -- /reportroq/bysdedtype?startdate=&enddate=&type=]
    @GetMapping(value = "/reportroq/bysdedtype",params = {"item","startdate","enddate","type"},produces = "application/json")
    public String[][]getRoqReportDate(@RequestParam("item") Integer item,@RequestParam("startdate") String startdate, @RequestParam("enddate") String enddate,@RequestParam("type") String type) {

       if (type.equals("weekly")) {
        return reportDao.getSaleReportByItemSDEDMonthly(item,startdate, enddate);
       }
       if (type.equals("Monthly")) {
        return reportDao.getSaleReportByItemSDEDMonthly(item,startdate, enddate);
       }
       return null;
    }
}
