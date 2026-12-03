import { Component } from '@angular/core';

@Component({
  imports: [],
  selector: 'app-avatar',
  styleUrl: './avatar.css',
  templateUrl: './avatar.html',
})
export class Avatar {
  localNome: string = "Bruno";
  localImage!: string; //ponto de exclamaçao desliga o alerta de var nao inicializada

logout() {
    console.log("Deslogado")
  }
}
