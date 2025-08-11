import { Component, OnInit } from '@angular/core';
import { IPastaMeal } from '../interfaces/i-pasta-meal';
import { SMeal } from '../services/s-meal';
import { Card } from '../card/card';

@Component({
  selector: 'app-pasta',
  imports: [Card],
  templateUrl: './pasta.html',
  styleUrl: './pasta.css'
})
export class Pasta implements OnInit{
  pastaMeals !: IPastaMeal[]; 
  constructor(private sMeal : SMeal){}

  ngOnInit(): void {

    this.sMeal.getPasta().subscribe({
      next : (res)=>{
        this.pastaMeals = res.recipes;
        console.log(this.pastaMeals);  
      },

      error : (err)=>{
        console.log(err);
      },

      complete : ()=>{
        console.log("pasta data is loaded");  
      },
    })
  }
}
