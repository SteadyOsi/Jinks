import { Component, EventEmitter, Output, signal } from '@angular/core';

@Component({
  selector: 'app-message-input',
  imports: [],
  templateUrl: './message-input.html',
  styleUrl: './message-input.scss',
})
export class MessageInput {
  // The text currently typed into the box.
  draft = signal('');

  // Emits the finished message text up to the parent chat component.
  @Output() send = new EventEmitter<string>();

  // Keep the signal in step with what the user types.
  onInput(event: Event) {
    this.draft.set((event.target as HTMLTextAreaElement).value);
  }

  // Enter sends; Shift+Enter falls through and inserts a new line.
  onEnter(event: Event) {
    if ((event as KeyboardEvent).shiftKey) {
      return;
    }

    event.preventDefault();
    this.submit();
  }

  submit() {
    const content = this.draft().trim();

    // Ignore empty or whitespace-only messages.
    if (content === '') {
      return;
    }

    this.send.emit(content);
    this.draft.set('');
  }
}
