import { Component, OnInit } from '@angular/core';
import { Contact } from '../../models/contact';

@Component({
  imports: [],
  selector: 'app-contacts-overview',
  styleUrl: './contacts-overview.css',
  templateUrl: './contacts-overview.html',
})
export class ContactsOverview implements OnInit {

  /* public name: string = '';
  public surname: string = '';
  public phone: string = '';
  public email: string = '';
  public company: string = '';

  public name_2: string = '';
  public surname_2: string = '';
  public phone_2: string = '';
  public email_2: string = '';
  public company_2: string = ''; */

  public contact1: Contact = new Contact('','','','','');
  public contact2: Contact = new Contact('','','','','');

  constructor() { }

  ngOnInit(): void {
    /* this.name = 'Ana';
    this.surname = 'Novak';
    this.phone = '+386 40 123 456';
    this.email = 'ana.novak@email.si';
    this.company = 'Mercator';

    this.name_2 = 'Bojan';
    this.surname_2 = 'Kralj';
    this.phone_2 = '+386 31 234 567';
    this.email_2 = 'bojan.kralj@email.si';
    this.company_2 = ''; */
    
    this.contact1.name = 'Ana';
    this.contact1.surname = 'Novak';
    this.contact1.phone = '+386 40 123 456';
    this.contact1.email = 'ana.novak@email.si';
    this.contact1.company = 'Mercator';

    this.contact2.name = 'Bojan';
    this.contact2.surname = 'Kralj';
    this.contact2.phone = '+386 31 234 567';
    this.contact2.email = 'bojan.kralj@email.si';
    this.contact2.company = '';
  }

  editButton(contact: Contact) {
    let text = '';

    if(contact.company) {
      text = 'Urejanje kontakta: ' + contact.name + ' ' + contact.surname + 
              '\nTelefon: ' + contact.phone +
              '\nEmail: ' + contact.email +
              '\nPodjetje: ' + contact.company;
      console.log(text);
    } else {
      text = 'Urejanje kontakta: ' + contact.name + ' ' + contact.surname + 
              '\nTelefon: ' + contact.phone +
              '\nEmail: ' + contact.email;
      console.log(text);
    }
    alert(text);
  }

}
