import { Component, Input } from '@angular/core';
import { ISeaFoodMeal } from '../interfaces/i-sea-food-meal';
import { IPizzaMeal } from '../interfaces/i-pizza-meal';
import { IPastaMeal } from '../interfaces/i-pasta-meal';

@Component({
  selector: 'app-card',
  imports: [],
  templateUrl: './card.html',
  styleUrl: './card.css'
})
export class Card {
  @Input() meal !: (ISeaFoodMeal | IPizzaMeal | IPastaMeal); 
}
