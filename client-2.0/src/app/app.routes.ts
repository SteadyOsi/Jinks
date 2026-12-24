import { Routes } from '@angular/router';
import { ChatPage } from './pages/chat-page/chat-page';
import { LoginPage } from './pages/login-page/login-page';
import { RegisterPage } from './pages/register-page/register-page';
import { Chat } from './components/chat/chat';

export const routes: Routes = [
    { path: '', component: ChatPage},
    { path: 'login', component: LoginPage},
    { path: 'register', component: RegisterPage},
    { path: '**', redirectTo: ''}
];
