import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { Sidebar } from "./components/ui/sidebar/sidebar";
import { PageWrapper } from "./components/ui/page-wrapper/page-wrapper";

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, Sidebar, PageWrapper],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  protected readonly title = signal('coding-challenge-diers');
}
