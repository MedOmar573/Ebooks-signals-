import { Component, inject, Signal } from '@angular/core';
import { EbookService } from '../ebook-service';
import { Ebook } from '../ebook';

@Component({
  selector: 'app-ebooks-list',
  standalone: false,
  templateUrl: './ebooks-list.html',
  styleUrl: './ebooks-list.css'
})
export class EbooksList {
  // Injection du service
  private ebookSrvc = inject(EbookService);

  // On expose directement la signal du service
  ebooks: Signal<Ebook[]> = this.ebookSrvc.ebooks;

  deleteEbook(id: number) {
    this.ebookSrvc.deleteEbook(id);
  }
}
