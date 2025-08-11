import { Component, OnInit } from '@angular/core';
import { SMeal } from '../services/s-meal';
import { RouterLink, RouterLinkActive, RouterOutlet } from '@angular/router';

@Component({
  selector: 'app-meals',
  imports: [RouterOutlet, RouterLink, RouterLinkActive],
  templateUrl: './meals.html',
  styleUrl: './meals.css'
})
export class Meals{

}
