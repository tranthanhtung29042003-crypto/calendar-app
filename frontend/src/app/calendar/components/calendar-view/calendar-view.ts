import { Component, EventEmitter, Output, ViewChild } from '@angular/core';
import { FullCalendarComponent, FullCalendarModule } from "@fullcalendar/angular";
import timeGridPlugin from '@fullcalendar/timegrid';
import interactionPlugin from '@fullcalendar/interaction';
import { CalendarOptions } from '@fullcalendar/core';

@Component({
  selector: 'app-calendar-view',
  standalone: true,
  imports: [FullCalendarModule],
  templateUrl: './calendar-view.html',
  styleUrl: './calendar-view.scss',
})

export class CalendarView {
  @Output() eventClickOutput = new EventEmitter<any>();

  @ViewChild('calendar') calendarComponent!: FullCalendarComponent;

  calendarOptions: CalendarOptions = {
    plugins: [timeGridPlugin, interactionPlugin],
    initialView: 'timeGridWeek',
   
  expandRows: true,
    headerToolbar: {
      left: 'prev,next today',
      center: 'title',
      right: 'timeGridWeek,timeGridDay'
    },


    // 🔥 EVENT TEST
    events: [
      
      {
        title: 'Design Review',
        start: '2026-03-30T08:00:00',
        end: '2026-03-30T10:00:00',
        backgroundColor: '#3b82f6',
        borderColor: '#3b82f6'
      },
      {
        title: 'Deep Work',
        start: '2026-03-30T10:00:00',
        end: '2026-03-30T12:00:00',
        backgroundColor: '#94a3b8',
        borderColor: '#94a3b8'
      },
      {
        title: 'Client Meeting',
        start: '2026-03-30T13:00:00',
        end: '2026-03-30T14:30:00',
        backgroundColor: '#fbbf24',
        borderColor: '#fbbf24'
      }
    ],
 
    eventsSet: (events) => {
  console.log('EVENTS:', events);
},
    eventClick: (info) => {
      console.log('CLICK OK', info.event);
       this.eventClickOutput.emit(info.event);
    }
  };
  goToDate(date: Date) {
    const api = this.calendarComponent.getApi();
    api.changeView('timeGridDay', date);
  }
}
