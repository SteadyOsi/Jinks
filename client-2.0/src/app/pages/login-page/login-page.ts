import { Component } from '@angular/core';
import { LoginCard } from '../../components/login-card/login-card';

@Component({
  standalone: true,
  imports: [ LoginCard ],
  selector: 'app-login-page',
  styleUrl: './login-page.scss',
  templateUrl: './login-page.html',
})
export class LoginPage {}
