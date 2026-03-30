import { Component, ViewChild } from '@angular/core';

import { Header } from "../components/header/header";
import { CalendarView } from "../components/calendar-view/calendar-view";
import { EventDetail } from "../components/event-detail/event-detail";
import { Sidebar } from '../components/sidebar/sidebar';

@Component({
  selector: 'app-layout',
  standalone: true,
  imports: [Sidebar, Header, CalendarView, EventDetail],
  templateUrl: './layout.html',
  styleUrl: './layout.scss',
})
export class Layout {
 selectedEvent: any = null;
  isOpen = false;



  @ViewChild(CalendarView)
calendarView!: CalendarView;

onDateChange(date: Date) {
  this.calendarView.goToDate(date);
}
onEventClick(event: any) {
   console.log('PARENT RECEIVED', event);
  this.selectedEvent = {
    title: event.title,
    start: event.start,
    end: event.end
  };
    this.isOpen = true;
}
}
