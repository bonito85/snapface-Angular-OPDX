import { Component, signal, OnInit } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { FaceSnap } from './face-snap/face-snap';
import { Color } from './color/color';
import { FaceSnapModel } from './models/face-snap.models';
@Component({
  selector: 'app-root',
  imports: [
    FaceSnap,
    Color
],
  templateUrl: './app.html',
  styleUrl: './app.scss'
})
export class App implements OnInit {
  mySnap!: FaceSnapModel; 
  firstSnap!: FaceSnapModel;

  ngOnInit() : void {
    this.mySnap = new FaceSnapModel(
      'My first snap',
      'https://www.allibert-trekking.com/uploads/media/images/851-jma-montagne.jpeg',
      new Date(),
      10,
    );

    this.firstSnap = new FaceSnapModel(
      'Ma fleure', 
      'https://cdn.sessile.fr/wp-content/webp-express/webp-images/doc-root/wp-content/uploads/2023/03/sessile-sessile-roses-a-la-tige-2-1000x1000.jpg.webp',
      new Date(),
      5,

    );
  }
}
