import { Component, OnInit } from '@angular/core';
import { SMeal } from '../services/s-meal';
import { IPizzaMeal } from '../interfaces/i-pizza-meal';
import { Card } from '../card/card';

@Component({
  selector: 'app-pizza',
  imports: [Card],
  templateUrl: './pizza.html',
  styleUrl: './pizza.css'
})
export class Pizza implements OnInit {
  pizzaMeals !: IPizzaMeal[]; 
  constructor(private sMeal : SMeal){}

  ngOnInit(): void {

    this.sMeal.getPizzas().subscribe({
      next : (res)=>{
        this.pizzaMeals = res.recipes;
        console.log(this.pizzaMeals);    
      },

      error : (err)=>{
        console.log(err);
      },

      complete : ()=>{
        console.log("Pizzas data is loaded");  
      },
    })

  }
}
