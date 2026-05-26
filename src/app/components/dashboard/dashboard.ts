import { Component, input } from '@angular/core';
import { Sidebar } from "../ui/sidebar/sidebar";
import { BaseWidgetCard } from "../ui/base-widget-card/base-widget-card";
import { CardContentDirective } from '../ui/cardContent.directive';
import { PatientListCard } from "../ui/patient-list-card/patient-list-card";

@Component({
  selector: 'app-dashboard',
  imports: [Sidebar, BaseWidgetCard, PatientListCard],
  templateUrl: './dashboard.html',
  styleUrl: './dashboard.css',
})
export class Dashboard {



}
