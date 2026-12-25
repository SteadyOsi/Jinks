import { Component } from '@angular/core';
import { SignUpCard } from '../../components/sign-up-card/sign-up-card';

@Component({
  imports: [SignUpCard],
  selector: 'app-register-page',
  styleUrl: './register-page.scss',
  templateUrl: './register-page.html',
})
export class RegisterPage {}
