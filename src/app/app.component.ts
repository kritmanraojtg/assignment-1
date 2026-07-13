import { Component, OnInit } from '@angular/core';

@Component({
  selector: 'app-root',
  templateUrl: './app.component.html',
  styleUrls: ['./app.component.scss'],
})
export class AppComponent implements OnInit {
  title = 'restaurant-admin-dashboard';
  isDarkTheme = false;

  ngOnInit(): void {
    document.body.classList.add('light-theme');
  }

  toggleTheme(): void {
    this.isDarkTheme = !this.isDarkTheme;

    document.body.classList.toggle('dark-theme', this.isDarkTheme);
    document.body.classList.toggle('light-theme', !this.isDarkTheme);
  }
}
