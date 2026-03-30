import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root',
})
export class Event {
    events: [
      {
        title: 'Concept Review';
        start: '2024-10-16T10:30:00';
        end: '2024-10-16T12:00:00';
        backgroundColor: '#e6f0ff';
        textColor: '#1d4ed8';
      },
      {
        title: 'Client Presentation';
        start: '2024-10-16T12:00:00';
        end: '2024-10-16T14:00:00';
        backgroundColor: '#fde68a';
        textColor: '#92400e';
      }
    ] | undefined
  getEvents() {
    return this.events;
  }
}
