import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';

// Uvoz komponent
import { Header } from './core/layout/header/header';
import { Footer } from './core/layout/footer/footer';
import { Login } from './features/auth/pages/login/login';
import { Signup } from './features/auth/pages/signup/signup';
import { ContactsOverview } from './features/contacts/pages/contacts-overview/contacts-overview';
import { ContactsNew } from './features/contacts/pages/contacts-new/contacts-new';
import { ContactsEdit } from './features/contacts/pages/contacts-edit/contacts-edit';

@Component({
  imports: [RouterOutlet, Header, Footer, Login, Signup, ContactsOverview, ContactsNew, ContactsEdit],
  selector: 'app-root',
  styleUrl: './app.css',
  templateUrl: './app.html',
})
export class App {
  protected readonly title = signal('Contacts-App');

  public loggedIn: boolean = true;

  public isLoginForm: boolean = false;

  public contactViewMode: string = 'nekaj'; // Mozne vrednosti: overview, new, edit

}
