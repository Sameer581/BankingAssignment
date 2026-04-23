import { Component } from '@angular/core';
import { RouterOutlet, RouterLink } from '@angular/router';
import { RecordsTableComponent } from "./records-table/records-table.component";

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [RecordsTableComponent],
  templateUrl: './app.component.html',
  styleUrl: './app.component.css'
})
export class AppComponent {
  title = 'banking';
}
