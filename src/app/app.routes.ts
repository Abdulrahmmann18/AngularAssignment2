import { About } from './about/about';
import { Home } from './home/home';
import { Routes } from '@angular/router';
import { Meals } from './meals/meals';
import { Team } from './team/team';
import { Contacts } from './contacts/contacts';
import { NotFound } from './not-found/not-found';
import { Seafood } from './seafood/seafood';
import { Pasta } from './pasta/pasta';
import { Pizza } from './pizza/pizza';

export const routes: Routes = [
    {path: '', redirectTo : "home", pathMatch : "full"},
    {path: 'home', component : Home},
    {path: 'about', component : About},
    {path: 'meals', component : Meals, children : [
        {path : '', component : Seafood },
        {path : 'seafood', component : Seafood },
        {path : 'pasta', component : Pasta },
        {path : 'pizza', component : Pizza }
        
    ]},
    {path: 'team', component : Team},
    {path: 'contacts', component : Contacts},
    {path: '**', component : NotFound}
];
