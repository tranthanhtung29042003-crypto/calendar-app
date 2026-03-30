import { Component, EventEmitter, Output, signal } from '@angular/core';
import { MatCardModule } from '@angular/material/card';
import { MatCalendar } from '@angular/material/datepicker';
import { MatNativeDateModule } from '@angular/material/core';
import { CreateEvent } from "../create-event/create-event";

@Component({
  selector: 'app-sidebar',
  standalone: true,
  imports: [
    MatCardModule,
    MatCalendar,
    MatNativeDateModule,
    CreateEvent
],
  templateUrl: './sidebar.html',
  styleUrl: './sidebar.scss',
})
export class Sidebar {
[x: string]: any;
  selectedDate: Date = new Date();
  activeMenu = 'global';
  isOpen = signal(false);

openModal() {
   console.log('CLICKED');
  this.isOpen.set(true);
}

closeModal() {
  this.isOpen.set(false);
}

  @Output() dateChange = new EventEmitter<Date>();

  onChange(date: Date) {
    this.dateChange.emit(date);
  }
  setActive(menu: string) {
  this.activeMenu = menu;
}

}
