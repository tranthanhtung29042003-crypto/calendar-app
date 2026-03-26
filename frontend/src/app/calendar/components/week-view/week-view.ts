import { Component } from '@angular/core';

@Component({
  selector: 'app-week-view',
  imports: [],
  templateUrl: './week-view.html',
  styleUrl: './week-view.scss',
})
export class WeekView {
hours = Array.from({ length: 24 }, (_, i) => i);
  days = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'];

}
