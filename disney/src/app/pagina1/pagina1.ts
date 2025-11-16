import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { DisneyService } from '../services/disney-service';

@Component({
  selector: 'app-pagina1',
  imports: [CommonModule],
  templateUrl: './pagina1.html',
  styleUrl: './pagina1.css',
})
export class Pagina1 {
  fact: any;
  constructor(private disneyService: DisneyService) {}
  ngOnInit() {
  this.caricaFatto();
}
  caricaFatto() {
  this.disneyService.getRandomFact().subscribe(risposta => {
  this.fact = risposta;
});
}
}