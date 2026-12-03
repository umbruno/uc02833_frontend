import { Component } from '@angular/core';

/**criando minha tipagem */
type aluno = {
  id : number,
  nome: string,
  telemovel: string,
}

@Component({
  imports: [],
  selector: 'app-tag-lista',
  styleUrl: './tag-lista.css',
  templateUrl: './tag-lista.html',
})
export class TagLista {
//comentários em linha - TS
/**Comentários em bloco - TS
 * 
 * Tipagem 
 * */
  minhaString: string = "Eu sou um texto";
  minhaString2 = "Eu também sou um texto";
  minhaString3 = "E eu também sou, mesmo sem ;"
  minhaString3Falsa: any = "Eu sou um texto ";
  minhaString3Falsa2: any;
  meuBoolean: boolean = false;
  
  aluno01: aluno = {id: 10, nome: "Nome", telemovel: "961224512"}

  //Arrays/Lista
  meuArray = ["Aa", "Be", "Ee"]
  meuArray2: string[] = ["Aa", "Be", "Ee"]
  meuArrayJs: any[] = [21, false, "Ee"]
  meuArrayJs2 = [21, false, "Ee"]

  constructor() {
    this.minhaString3Falsa = 10;
    this.meuBoolean = true;

    //For Loop
    for (let index = 0; index < this.meuArray.length; index++) {
      const element = this.meuArray[index];
      console.log("meus andares: ", element);
    }
  }
}
