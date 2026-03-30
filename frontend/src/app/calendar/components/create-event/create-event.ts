import { Component, EventEmitter, Output } from '@angular/core';
import {
  trigger,
  state,
  style,
  animate,
  transition
} from '@angular/animations';
@Component({
  selector: 'app-create-event',
  imports: [],
  standalone: true,
  templateUrl: './create-event.html',
  styleUrl: './create-event.scss',
  animations: [
  trigger('slideIn', [
    transition(':enter', [
      style({ transform: 'translateY(100%)', opacity: 0 }),
      animate(
        '250ms ease',
        style({ transform: 'translateY(0)', opacity: 1 })
      ),
    ]),
    transition(':leave', [
      animate(
        '200ms ease',
        style({ transform: 'translateY(100%)', opacity: 0 })
      ),
    ]),
  ]),
],
})
export class CreateEvent {
   @Output() close = new EventEmitter<void>();

files: File[] = [];

onFileSelect(event: any) {
  this.files.push(...event.target.files);
}

onDrop(event: DragEvent) {
  event.preventDefault();
  if (event.dataTransfer?.files) {
    this.files.push(...Array.from(event.dataTransfer.files));
  }
}

onDragOver(event: DragEvent) {
  event.preventDefault();
}
}
