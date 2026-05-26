import { Component } from '@angular/core';
import { Sidebar } from "../sidebar/sidebar";
import { RouterOutlet } from '@angular/router';

@Component({
  selector: 'app-page-wrapper',
  imports: [Sidebar, RouterOutlet],
  templateUrl: './page-wrapper.html',
  styleUrl: './page-wrapper.css',
})
export class PageWrapper {

}
