import { CommonModule } from '@angular/common';
import { Component, OnInit } from '@angular/core';
import { NgModule} from '@angular/core';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-color',
  imports: [CommonModule, FormsModule],
  templateUrl: './color.html',
  styleUrl: './color.scss'
})
// Classe qui liste les couleurs disponibles
export class Color implements OnInit{

  colors: string[] = [];
  // Propriété pour stocker les couleurs
  title!: string;
  description!: string;
  cretaedAt!: Date;
  newColor: string = ''; // Propriété pour stocker la nouvelle couleur à ajouter


  ngOnInit(): void {
    // Initialisation des couleurs si nécessaire
    this.colors = ['Rouge', 'Vert', 'Bleu', 'Jaune', 'Orange', 'Violet'];
    this.title = 'Liste des couleurs';
    this.description = 'Voici une liste de couleurs disponibles';
    this.cretaedAt = new Date();

  }

  // Méthode pour ajouter une nouvelle couleur
  onAddColor(): void {
    if (this.newColor && !this.colors.includes(this.newColor)) {
      this.colors.push(this.newColor);
      this.newColor = ''; // Réinitialise le champ
    }
  }
}
