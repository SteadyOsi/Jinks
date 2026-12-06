import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Message as MessageModel } from '../models/message';

// Shape of the server's reply to POST /messages.
export type SendMessageResponse = {
  success: boolean;
  message: MessageModel;
};

@Injectable({
  providedIn: 'root',
})
export class Message {
  constructor(private http: HttpClient) {}

  // Adds a new message to a conversation.
  SendMessage(conversationID: number, senderID: number, content: string) {
    const body = {
      conversationID: conversationID,
      senderID: senderID,
      content: content,
    };
    return this.http.post<SendMessageResponse>('http://localhost:3000/messages', body);
  }
}
