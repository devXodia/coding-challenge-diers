import { Component } from '@angular/core';
import { BaseWidgetCard } from '../base-widget-card/base-widget-card';
import { CardContentDirective } from '../cardContent.directive';
import * as fakePatientStore from '../patient-list-card/data-access/fake-patients.store';
@Component({
  selector: 'app-patient-list-card',
  imports: [BaseWidgetCard, CardContentDirective],
  templateUrl: './patient-list-card.html',
  styleUrl: './patient-list-card.css',
})
export class PatientListCard {
  patients = fakePatientStore.getAllPatients();
}
