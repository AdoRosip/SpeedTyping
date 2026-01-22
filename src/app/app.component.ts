import { Component } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { TypingComponent } from './components/typing/typing.component';

@Component({
  selector: 'app-root',
  imports: [TypingComponent],
  templateUrl: './app.component.html',
  styleUrl: './app.component.scss'
})
export class AppComponent {
  title = 'typingSpeedTest';
}
