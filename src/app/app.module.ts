import { NgModule } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';
import { RouterModule } from '@angular/router';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';


import { AppComponent } from './app.component';
import { PetFormComponent } from './pets/pet-form.component';
import { CalendarComponent } from './appointments/calendar.component';
import { HistoryComponent } from './pets/history.component';
import { PetService } from './pets/pet.service';
import { AppointmentService } from './appointments/appointment.service';
import { DateFormatPipe } from './shared/date-format.pipe';
import { UpcomingDirective } from './shared/upcoming.directive';

@NgModule({
  declarations: [
    AppComponent,
    PetFormComponent,
    CalendarComponent,
    HistoryComponent,
    DateFormatPipe,
    UpcomingDirective
  ],
  imports: [
    BrowserModule,
    FormsModule,
    ReactiveFormsModule,
    RouterModule.forRoot([
      { path: '', component: CalendarComponent },
      { path: 'pets/new', component: PetFormComponent },
      { path: 'pets/:id/history', component: HistoryComponent }
    ])
  ],
  providers: [PetService, AppointmentService],
  bootstrap: [AppComponent]
})
export class AppModule {}
