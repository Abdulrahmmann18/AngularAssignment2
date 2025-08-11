import { Component } from '@angular/core';
import { TeamSupervisor } from '../team-supervisor/team-supervisor';

@Component({
  selector: 'app-team',
  imports: [TeamSupervisor],
  templateUrl: './team.html',
  styleUrl: './team.css'
})
export class Team {
  sectionHidden : boolean = false;

  hideSection(e : any) {
    console.log(e);
    this.sectionHidden = e;
  }
}
