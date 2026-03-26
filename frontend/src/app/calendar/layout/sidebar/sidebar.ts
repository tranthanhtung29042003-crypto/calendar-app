import { Component } from '@angular/core';

@Component({
  selector: 'app-sidebar',
  imports: [],
  templateUrl: './sidebar.html',
  styleUrl: './sidebar.scss',
})
export class Sidebar {
  users = [
  { name: 'John', active: true },
  { name: 'Jane', active: false },
  { name: 'Mike', active: true }
];
}
