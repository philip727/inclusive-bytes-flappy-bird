import { imageAssets, Sprite } from "kontra";

export const FLOOR_HEIGHT = 64;

export class Floor {
    floorOne: Sprite;
    floorTwo: Sprite;

    constructor(floorWidth: number, canvasHeight: number) {
        let floorImgOne = imageAssets["assets/floor.png"];
        let floorImgTwo = imageAssets["assets/floor2.png"];

        this.floorOne = Sprite({
            x: 0,
            y: canvasHeight - FLOOR_HEIGHT,
            width: floorWidth,
            height: FLOOR_HEIGHT,
            image: floorImgOne,
            dx: -2,
        });

        this.floorTwo = Sprite({
            x: floorWidth,
            y: canvasHeight - FLOOR_HEIGHT,
            width: floorWidth,
            height: FLOOR_HEIGHT,
            image: floorImgTwo,
            dx: -2,
        });
    }

    resetPositionsOfFloor = () => {
        if (this.floorOne.x + this.floorOne.width < 0) {
            this.floorOne.x = 0 + this.floorOne.width - 2;
        }

        if (this.floorTwo.x + this.floorTwo.width < 0) {
            this.floorTwo.x = 0 + this.floorTwo.width - 2;
        }
    }

    update = () => {
        this.floorOne.update();
        this.floorTwo.update();
    }

    render = () => {
        this.floorOne.render();
        this.floorTwo.render();
    }
}
