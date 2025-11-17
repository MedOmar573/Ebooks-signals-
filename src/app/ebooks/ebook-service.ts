import { Injectable, signal } from '@angular/core';
import { Ebook } from './ebook';
import { Subject } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class EbookService {
  public ebooks =signal <Ebook[]>( [
    {id : 1, title : 'Atomic Habits', author : 'James Clear', price : 30},
    {id : 2, title : 'The slight edge', author : 'Jeff Olsen', price : 25}
  ]);
  getEbookById(id : number) : Ebook | undefined{
    return this.ebooks().find(b=>b.id === id);
  }

  getLastId(): number{
    return this.ebooks()[this.ebooks().length - 1].id
  }

  addEbook(ebook : Ebook) : void{
    this.ebooks.update(b=>[...b, ebook]);
  }

  editEbook(ebook : Ebook) : void{
    this.ebooks.update(b=>b.map(e => e.id === ebook.id?ebook:e));
  }

  deleteEbook(id : number){
    this.ebooks.update(b=>b.filter(e =>e.id !== id));
    console.log(this.ebooks());
  }
  
}
