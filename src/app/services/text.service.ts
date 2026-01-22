import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { map, Observable } from 'rxjs';

export interface TypingText {
  id: string;
  title?: string;
  text: string;
}

@Injectable({
  providedIn: 'root'
})
export class TextService {

  private texts$: Observable<TypingText[]>;

  constructor(private html: HttpClient) {
    this.texts$ = this.html.get<TypingText[]>('assets/typing-texts.json');
  }

  getRandomText(){
    return this.texts$.pipe(
      map(texts => {
      if(!texts?.length) throw new Error('No typing texts available')
      const randomIdx = Math.floor(Math.random() * texts.length)
      return texts[randomIdx]
    }))
  }
}
