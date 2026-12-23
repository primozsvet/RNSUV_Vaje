import { Component, OnInit } from '@angular/core';

@Component({
  imports: [],
  selector: 'app-contacts-overview',
  styleUrl: './contacts-overview.css',
  templateUrl: './contacts-overview.html',
})
export class ContactsOverview implements OnInit {

  public name: string = '';
  public surname: string = '';
  public phone: string = '';
  public email: string = '';
  public company: string = '';

  public name_2: string = '';
  public surname_2: string = '';
  public phone_2: string = '';
  public email_2: string = '';
  public company_2: string = '';

  constructor() { }

  ngOnInit(): void {
    this.name = 'Ana';
    this.surname = 'Novak';
    this.phone = '+386 40 123 456';
    this.email = 'ana.novak@email.si';
    this.company = 'Mercator';

    this.name_2 = 'Bojan';
    this.surname_2 = 'Kralj';
    this.phone_2 = '+386 31 234 567';
    this.email_2 = 'bojan.kralj@email.si';
    this.company_2 = '';
  }

  editButton(name: string, surname: string, phone: string, email: string, company: string) {
    let text = '';

    if(company) {
      text = 'Urejanje kontakta: ' + name + ' ' + surname + 
              '\nTelefon: ' + phone +
              '\nEmail: ' + email +
              '\nPodjetje: ' + company;
      console.log(text);
    } else {
      text = 'Urejanje kontakta: ' + name + ' ' + surname + 
              '\nTelefon: ' + phone +
              '\nEmail: ' + email;
      console.log(text);
    }
    alert(text);
  }

}
