import { Component, signal } from '@angular/core';
import { TextService, TypingText } from '../../services/text.service';
import { Observable } from 'rxjs';
import { AsyncPipe } from '@angular/common';

@Component({
  selector: 'app-typing',
  imports: [AsyncPipe],
  templateUrl: './typing.component.html',
  styleUrl: './typing.component.scss'
})
export class TypingComponent {
  public countState = signal(0)
  public personalBest = 0
  public currentText$!: Observable<TypingText>

  constructor(private textService: TextService){}

  ngOnInit(){
    this.currentText$ = this.textService.getRandomText()
  } 
}
