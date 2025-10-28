import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { ActivatedRoute } from '@angular/router';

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

  constructor(private route: ActivatedRoute) {
    this.route.paramMap.subscribe(params => {
      const agentId = params.get('agentId');
      if (agentId) {
        this.agentName = agentId;
      }
    });
  }

  sendMessage() {
    this.sentMessage = `Message sent securely to the getaway driver 🚗💨 (Agent: ${this.agentName}, Urgency: ${this.urgency})`;
    this.message = '';
    this.agentName = '';
    this.urgency = 'Low';
  }
}
