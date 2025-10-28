import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-contact',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './contact.html',
  styleUrl: './contact.css',
})
export class Contact {
  agentName = '';
  message = '';
  urgency = 'Low';
  sentMessage = '';

  sendMessage() {
    // For this demo we just set a local confirmation message.
    this.sentMessage = `Message sent securely to the getaway driver 🚗💨 (Agent: ${this.agentName}, Urgency: ${this.urgency})`;
    // reset form lightly
    this.message = '';
    this.agentName = '';
    this.urgency = 'Low';
  }
}
