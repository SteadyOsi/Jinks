import { ComponentFixture, TestBed } from '@angular/core/testing';
import { SignUpCard } from './sign-up-card';

describe('SignUpCard', () => {
  let component: SignUpCard;
  let fixture: ComponentFixture<SignUpCard>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [SignUpCard],
    }).compileComponents();

    fixture = TestBed.createComponent(SignUpCard);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
