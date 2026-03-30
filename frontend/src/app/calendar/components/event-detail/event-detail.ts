import { Component, EventEmitter, Input, Output } from '@angular/core';
import { MatIconModule } from '@angular/material/icon';
import {
  trigger,
  state,
  style,
  animate,
  transition
} from '@angular/animations';
import { DatePipe
 } from '@angular/common';
@Component({
  selector: 'app-event-detail',
  standalone: true,
  imports: [DatePipe, MatIconModule],
  templateUrl: './event-detail.html',
  styleUrl: './event-detail.scss',
  animations: [
    trigger('slideInOut', [
      state('closed', style({
        transform: 'translateX(100%)'
      })),
      state('open', style({
        transform: 'translateX(0)'
      })),
      transition('closed <=> open', animate('300ms ease-in-out'))
    ])
  ]
})
export class EventDetail {
  @Input() event: any;
   @Output() close = new EventEmitter<void>();

  state: 'open' | 'closed' = 'closed';

ngOnChanges() {
  console.log('EVENT CHANGE:', this.event);

  if (this.event) {
    this.state = 'open';
  } else {
    this.state = 'closed';
  }
}

}
