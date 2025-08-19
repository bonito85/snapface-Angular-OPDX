export class FaceSnapModel {
    constructor(
        public title: string, 
        public imageUrl: string,
        public createdAt: Date,
        public snaps: number
    ) { }

    removeSnap(): void {
        this.snaps--;
    }
    addSnap(): void {
        this.snaps++;
    }
}