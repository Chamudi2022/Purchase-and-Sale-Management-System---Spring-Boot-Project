package lk.tharinducreation.configuration;

import org.springframework.context.annotation.Bean;
import org.springframework.context.annotation.Configuration;
import org.springframework.security.config.annotation.web.builders.HttpSecurity;
import org.springframework.security.config.annotation.web.configuration.EnableWebSecurity;
import org.springframework.security.crypto.bcrypt.BCryptPasswordEncoder;
import org.springframework.security.web.SecurityFilterChain;

@Configuration      //dute to writting configuration
@EnableWebSecurity  //web pages works under configuration. so websecurity should be unabled 
public class webConfiguration {
    @Bean  //creating a object
     public SecurityFilterChain securityFilterChain(HttpSecurity http) throws Exception {

         //service authentication maching

          //auth is a authentication/http object. this is a parameter
         http.authorizeHttpRequests(auth ->{
            auth
            //give permission for all to bootstrap
            .requestMatchers("/bootstrap-5.2.3-dist/**").permitAll() 
            .requestMatchers("/css/**").permitAll() 
            .requestMatchers("/datatables-2.1.8/**").permitAll()
            .requestMatchers("/fontawesome-free-6.4.2/**").permitAll()
            .requestMatchers("/images/**").permitAll()
            .requestMatchers("/login").permitAll() //all users have access for login
            .requestMatchers("/index").permitAll() //login page isn't created directly in the system instead of create index page(web page), so should give access for index to all
            .requestMatchers("/createadmin").permitAll()
            .requestMatchers("/dashboard").hasAnyAuthority("Admin","Manager","Excecutive","Receptionist") //dashboard can access only Admin,Manager,Receptionist
                    //more services have after employee 
            .requestMatchers("/employee/**").hasAnyAuthority("Admin","Manager","Excecutive")
                    //more services have after user 
            .requestMatchers("/user/**").hasAnyAuthority("Admin","Manager","Excecutive")
            .requestMatchers("/privilage/**").hasAnyAuthority("Admin","Manager","Excecutive") 
            .requestMatchers("/item/**").hasAnyAuthority("Admin","Manager","Excecutive","Receptionist")
            .requestMatchers("/supplier/**").hasAnyAuthority("Admin","Manager","Excecutive")
            .requestMatchers("/pricerequest/**").hasAnyAuthority("Admin","Manager","Excecutive")
            .requestMatchers("/pricelist/**").hasAnyAuthority("Admin","Manager","Excecutive")
            .requestMatchers("/purchaseorder/**").hasAnyAuthority("Admin","Manager","Excecutive")
            .requestMatchers("/grn/**").hasAnyAuthority("Admin","Manager","Excecutive")
            .requestMatchers("/supplierpayment/**").hasAnyAuthority("Admin","Manager","Excecutive")
            .requestMatchers("/customer/**").hasAnyAuthority("Admin","Manager","Excecutive")
            .requestMatchers("/customerorder/**").hasAnyAuthority("Admin","Manager","Excecutive","Receptionist")
            .requestMatchers("/customerinvoice/**").hasAnyAuthority("Admin","Manager","Receptionist","Excecutive")
            .requestMatchers("/customerpayment/**").hasAnyAuthority("Admin","Manager","Receptionist","Excecutive")
            .requestMatchers("/delivery/**").hasAnyAuthority("Admin","Manager","Excecutive")
              .requestMatchers("/inventory/**").hasAnyAuthority("Admin","Manager","Excecutive")
            .requestMatchers("/reportcustomerpayment/**").hasAnyAuthority("Admin","Manager","Excecutive")
            .requestMatchers("/reportroq/**").hasAnyAuthority("Admin","Manager","Excecutive")
        
            .anyRequest().authenticated(); //Only user accounts with the relevant role have access
         }) //http is a our request. can handle athuthenticate by authorizeHttpRequests

         //login details

          //login is a login/http object. this is a parameter
         .formLogin(login -> {
            login.loginPage("/login")
            .defaultSuccessUrl("/dashboard" , true) //if login is successesd after always go to dashboard
            .failureUrl("/login?error=usernamepassworderror") //if fail login after go to login page again 

            //?error=userpassworderror - system generate one error message foo both of username and password. reason more protect the system from hackers. so noe generate common errors. 

            //usernamepassword is value, error is name of parameter
            .usernameParameter("username")
            .passwordParameter("password");
            //username and password parametors should be equeled properties of username and password in user entity
        })

         //login details

         //logout is a logout/http object. this is a parameter
        .logout(logout -> {
             logout
             .logoutUrl("/logout")
             .logoutSuccessUrl("/login"); //if logout successfully after go to login
        })

        //handle exception for return error page
        .exceptionHandling(exp ->{
            exp.accessDeniedPage("/errorpage"); //if access denied so go to errorpage
        })
        
         //csrf is a csrf/http object. this is a parameter

        //js files have been linked in html file. we want to work these js file's requests. so use csrf. ex: js file has privilage/alldata , /employee/delete etc....
        .csrf(csrf -> {
              csrf.disable();
        });
         return http.build();
         
     }

     @Bean  //creating a object
       //BCryptPasswordEncoder has one-way encryption (only can do encrypt, can't do decrypt)- encrypt the password. so, craeting object of password encryption
     public BCryptPasswordEncoder bCryptPasswordEncoder(){   //bCryptPasswordEncoder is the method name
              return new BCryptPasswordEncoder();     //calling constructor of BCryptPasswordEncoder and return an instance 
     }
     //constructor ekak ennanam class ekak athule inna oni. enam bean eken karanne object ekak hadala denawa. emanisa onima thanaka insatance ekak use karanna puluwan

}
