import { NgStyle } from '@angular/common';
import { Component, signal } from '@angular/core';


@Component({
  selector: 'app-apropos',
  imports: [NgStyle],
  templateUrl: './apropos.html',
  styleUrl: './apropos.css',
})
export class Apropos {
  photo=signal("images/parrures.jpg")
  des=signal("photo carte afrique sur les ressources naturelles")
  compteur=signal(0)
  add(){
    if(this.compteur()<10){
      this.compteur.set(this.compteur()+1);
    }
  }

  //fonction pour diminuer 0 -1 au compteur de chaque
  diminuer(){
    if(this.compteur()>0){
      this.compteur.set(this.compteur()-1);
    }
  }

  reset(){
    this.compteur.set(0);
  }

 
  





}
