import { Component } from '@angular/core';
import { Header } from "../header/header";
import { Sidebar } from "../sidebar/sidebar";
import { WeekView } from '../../components/week-view/week-view';
@Component({
  selector: 'app-calendar-layout',
  imports: [Header, Sidebar, WeekView],
  templateUrl: './calendar-layout.html',
  styleUrl: './calendar-layout.scss',
})
export class CalendarLayout {}
