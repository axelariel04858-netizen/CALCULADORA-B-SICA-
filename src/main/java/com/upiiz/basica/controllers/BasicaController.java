package com.upiiz.basica.controllers;

import org.springframework.stereotype.Controller;
import org.springframework.web.bind.annotation.GetMapping;

@Controller
public class BasicaController {
    @GetMapping
    public String calculadora(){
        return "calculadora";
    }
}