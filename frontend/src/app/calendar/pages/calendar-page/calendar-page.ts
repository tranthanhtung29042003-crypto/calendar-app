import { Component, ViewChild } from '@angular/core';
import { Layout } from '../../layout/layout';
import { CalendarView } from '../../components/calendar-view/calendar-view';


@Component({
  selector: 'app-calendar-page',
  standalone: true,
  imports: [Layout],
  templateUrl: './calendar-page.html',
  styleUrl: './calendar-page.scss',
})
export class CalendarPage {
@ViewChild(CalendarView)
calendarView!: CalendarView;

onDateChange(date: Date) {
  this.calendarView.goToDate(date);
}
}
