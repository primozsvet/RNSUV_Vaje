import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';

// Uvoz komponent
import { Header } from './core/layout/header/header';
import { Footer } from './core/layout/footer/footer';
import { Login } from './features/auth/pages/login/login';

@Component({
  imports: [RouterOutlet, Header, Footer, Login],
  selector: 'app-root',
  styleUrl: './app.css',
  templateUrl: './app.html',
})
export class App {
  protected readonly title = signal('Contacts-App');
}
