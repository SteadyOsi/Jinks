import { MessageInput } from './message-input/message-input';
import { MessageList } from './message-list/message-list';
import { ChatHeader } from './chat-header/chat-header';
import { Message } from '../../models/message';
import { Conversation } from '../../services/conversation';
import { Message as MessageService } from '../../services/message';
import { Component, Input, signal } from '@angular/core';

@Component({
  selector: 'app-chat',
  imports: [ChatHeader, MessageList, MessageInput],
  templateUrl: './chat.html',
  styleUrl: './chat.scss',
})
export class Chat {
  private currentConversationId: number | undefined;
  messages = signal<Message[]>([]);

  constructor(
    private conversationService: Conversation,
    private messageService: MessageService,
  ) {}

  onSend(content: string) {
    if (this.currentConversationId === undefined) {
      console.error('No conversation selected; cannot send message');
      return;
    } else {
      // Hard-coded as user 2 until there is a login.
      this.messageService.SendMessage(this.currentConversationId, 2, content).subscribe({
        next: (res) => {
          // Signals need a new array, so copy the list and add the saved message.
          this.messages.update((msgs) => [...msgs, res.message]);
        },
        error: (error) => {
          console.error('Failed to send message', error);
        },
      });
    }
  }

  @Input() set conversationId(id: number | undefined) {
    // Clear the previous chat while nothing is selected or a new one loads.
    if (id === undefined) {
      this.messages.set([]);
      return;
    }

    this.messages.set([]);
    this.conversationService.getConversation(id).subscribe({
      // Replace the visible messages with the selected conversation's history.
      next: (conversation) => {
        this.messages.set(conversation.messages);
      },
      error: (error) => {
        console.error('Failed to load conversation messages', error);
      },
    });

    this.currentConversationId = id;
  }
}
