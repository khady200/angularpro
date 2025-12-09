import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-article',
  imports: [FormsModule],
  templateUrl: './article.html',
  styleUrl: './article.css',
})
export class Article {
nom:string='tele';
stock:number=10;
photo:string="images/fem2.jpg";
comentaire:string="teste article"
diminuerstock (){
  if (this.stock>0) {
   this.stock =this.stock-1; 
  }
  
}
}
