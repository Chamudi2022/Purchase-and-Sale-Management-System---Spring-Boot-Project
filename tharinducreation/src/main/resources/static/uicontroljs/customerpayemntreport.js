

const generateReport = () => {

  //generate table
  //taking data to dataList --  function is defined under commonFunction   
  //dateStartDate yanu start date eke id eka  
  //static drop down thiyena nisa .value lesa access karanna puluwan
  let dataList = getServiceRequest("/reportcustomerpayment/bysdedtype?startdate="+dateStartDate.value+"&enddate="+dateEndDate.value+"&type="+selectType.value);
  // reciving data from db to frontend

  // url eke request karama output eka enne array ekak athule arrays lesa. emanisa object and property format ekata convert karayuthui. 
  let reportDataList = new Array();
  let data = new Array();
  let label = new Array(); 
  //for index ekak liyanawa dataList ekata. list ekak nisa loop ekak liyanne. me loop eke thiyenne one by one.
  for (const index in dataList) {
    let object = new Object();
    //properties 2ka wena wenama object eka thulata add karanawa
    object.month = dataList[index][0];  //datalist eken ekak kiyanne index ekak. eken enne ekak. eyinuth 1st index eka enne.
    object.amount = dataList[index][1];
    reportDataList.push(object);

    label.push(dataList[index][0]);  //label ekata ganne month
    data.push(dataList[index][1]);   //data ekata ganne amount
  }

  // data types
  // string  = string / date / number
  // function = object / array / boolean
  let columnList = [
    { columnName: "month", dataType: "string" },
    { columnName: "amount", dataType: "decimal" }

  ];


  // call fillDataIntoReportTableTwo function(tableBodyId ,dataList,columnList)
  fillDataIntoReportTableTwo(tableBodyCustomerPayment, reportDataList, columnList);



  //generate chart
  const ctx = document.getElementById('myChart');
 
  //start, end dates and type change karala generate ha print karanna puluwan.
  if (Chart.getChart("myChart") != undefined){
     Chart.getChart("myChart").destroy();
  }

  new Chart(ctx, {
    type: 'bar',
    data: {
      labels: label,  //label yanu uda hadapu label eka
      datasets: [{
        label: '# of Votes',
        data: data,  //data yanu uda hadapu data eka
        borderWidth: 1
      }]
    },
    options: {
      scales: {
        y: {
          beginAtZero: true
        }
      }
    }
  });
}

const printChart = () => {

   const ctx = document.getElementById('myChart');

  // open a new tab from exisisting place
  let newWindow = window.open();
  //  change name in browser using js 
  let printView = "<head><title>Customer Payment Report Print</title><link rel='stylesheet' href='bootstrap-5.2.3-dist/css/bootstrap.min.css'></head>" + "<body>" + "<h1>Purchase Report</h1><br>"
    + "<div class='row'>"
    + "<div class='col-6'>" + customerPaymentReport.outerHTML + "</div>"
    + "<div class='col-6'><img src='" + ctx.toDataURL() + "'/></div>"
    + "</div></body>";
  //chartjs eka print karanna puluwan wenne image ekak bawata convert karala. canvas eke id eka wenne ctx 
  newWindow.document.write(printView);

  // display print table 1500ms of time
  setInterval(() => {          //arrow function
    //   after 1500ms
    //   stop
    newWindow.stop();
    // print
    newWindow.print();
    // close  == when click cancel button auto redirect employee table
    newWindow.close();

  }, 1500)
}