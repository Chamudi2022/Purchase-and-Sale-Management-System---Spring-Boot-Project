 window.addEventListener("load",() =>{
       moduleList = getServiceRequest("/moduleWithoutUser");  //log unu userta, privilage nathi modules genwa ganima
       for (const module of moduleList) {  //moduleList eken module eka genwa ganima
        $('.${module.name}').css("display","none");  //log wena userta privilage nathi modules topnav bar eken remove kirima. emanisa li walata class damma
       }
 
      }) 