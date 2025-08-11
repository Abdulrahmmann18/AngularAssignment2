import { Component, Input, OnInit } from '@angular/core';
import { ISeaFoodMeal } from '../interfaces/i-sea-food-meal';
import { Card } from '../card/card';
import { SMeal } from '../services/s-meal';

@Component({
  selector: 'app-seafood',
  imports: [Card],
  templateUrl: './seafood.html',
  styleUrl: './seafood.css'
})
export class Seafood implements OnInit {

  seaFoodMeals !: ISeaFoodMeal[]; 
  constructor(private sMeal : SMeal){}

  ngOnInit(): void {
    this.sMeal.getSeaFood().subscribe({
      next : (res)=>{
        this.seaFoodMeals = res.recipes;
        console.log(this.seaFoodMeals);    
      },

      error : (err)=>{
        console.log(err);
      },

      complete : ()=>{
        console.log("SeaFood data is loaded");  
      },
    })
  }

  
}
