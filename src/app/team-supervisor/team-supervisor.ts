import { Component, EventEmitter, Output } from '@angular/core';

@Component({
  selector: 'app-team-supervisor',
  imports: [],
  templateUrl: './team-supervisor.html',
  styleUrl: './team-supervisor.css'
})
export class TeamSupervisor {
  @Output() activateFlag : EventEmitter<boolean> = new EventEmitter;

  sendFlag() {
    this.activateFlag.emit(true);
  }
}
