import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { CalendarLayout } from './layout/calendar-layout/calendar-layout';

const routes: Routes = [
  {
    path: '',
    component: CalendarLayout
  }
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule],
})
export class CalendarRoutingModule {}
