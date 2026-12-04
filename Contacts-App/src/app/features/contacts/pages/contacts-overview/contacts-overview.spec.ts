import { ComponentFixture, TestBed } from '@angular/core/testing';
import { ContactsOverview } from './contacts-overview';

describe('ContactsOverview', () => {
  let component: ContactsOverview;
  let fixture: ComponentFixture<ContactsOverview>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ContactsOverview],
    }).compileComponents();

    fixture = TestBed.createComponent(ContactsOverview);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
