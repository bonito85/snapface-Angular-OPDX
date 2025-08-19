import { Component, Input, OnInit } from '@angular/core';
import { FaceSnapModel } from '../models/face-snap.models';

@Component({
  selector: 'app-face-snap',
  standalone: true,
  imports: [],
  templateUrl: './face-snap.html',
  styleUrl: './face-snap.scss'
})
export class FaceSnap implements OnInit {
  @Input() faceSnap!: FaceSnapModel;

  snapButtonText!: string;
  message!: string;
  userHasSnapped!: boolean;

  ngOnInit(): void {
    this.message = 'Vous avez deja snapé';
    this.snapButtonText = 'Oh Snap!';
    this.userHasSnapped = false; // Initialiser à false pour indiquer que l'utilisateur n'a pas encore snapé
  }
  
  snap(): void {
       this.faceSnap.addSnap();
       this.snapButtonText = 'Oops, unSnap';
      this.userHasSnapped = true;
     }
     unSnap(): void {
      this.faceSnap.removeSnap();
     this.snapButtonText = 'Oh Snap';
     this.userHasSnapped = false;
     }
      onSnap() {
     if (this.userHasSnapped) {
      this.unSnap();
    } else {
     this.snap();
    }
    
    // Ajouter une méthode pour afficher le message de snap
/*  onAddsnap(): void {
    if (this.userHasSnapped) {
      this.faceSnap.snaps--;
      this.snapButtonText = 'Oh Snap';
      this.userHasSnapped = false;
    } else {
      this.faceSnap.snaps++;
      this.snapButtonText = 'Oops, unSnap';
      this.userHasSnapped = true;
    }*/
  }
  /**
   * Possible de faire le code en plus propre 
   * On déclare deux fonctions snap() et unSnap()
   * Exemple : 
   *  snap(): void {
   *    this.snaps++;
   *    this.snapButtonText = 'Oops, unSnap';
   *   this.userHasSnapped = true;
   *  }
   *  unSnap(): void {
   *   this.snaps--;
   *  this.snapButtonText = 'Oh Snap';
   *  this.userHasSnapped = false;
   *  }
   * Et dans la méthode onAddsnap() on appelle snap() ou unSnap() en fonction de userHasSnapped
   * Cela permet de rendre le code plus lisible et maintenable.
   * Cela permet aussi de séparer les responsabilités et de rendre le code plus facile à comprendre.
   * onSnap() {
   *  if (this.userHasSnapped) {
   *   this.unSnap();
   * } else {
   *  this.snap();
   * }
   * }
   */

  // Ajouter une méthode pour compter le nombre de snaps
 /* onAddsnap(): void {
    this.snaps++;
  }*/

}
