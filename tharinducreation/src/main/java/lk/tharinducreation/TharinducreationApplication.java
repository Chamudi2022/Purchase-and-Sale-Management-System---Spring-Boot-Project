package lk.tharinducreation;

import org.springframework.boot.SpringApplication;
import org.springframework.boot.autoconfigure.SpringBootApplication;
import org.springframework.web.bind.annotation.RestController;
import org.springframework.web.servlet.ModelAndView;
import org.springframework.web.bind.annotation.RequestMapping;



// due to run mappping  -- implement karana mapping siyalla servelet container ekata add we
@RestController
// due spring application
@SpringBootApplication
public class TharinducreationApplication {

	public static void main(String[] args) {
		// run spring application and main class
		SpringApplication.run(TharinducreationApplication.class, args);

		System.out.println("Hello");
	}

	// request mapping for load index UI [url --->  /index]
    @RequestMapping(value = "/index")
    // mapping function
	// ModelAndView ----- return html
	public ModelAndView loadIndexPageUI() {
		// ModelAndView is a return type. so, creating function

		// create instance ModelAndView
		ModelAndView indexPageUI = new ModelAndView();
		// add UI
		indexPageUI.setViewName("index.html");
		return indexPageUI;
	}
	

}
