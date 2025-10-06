import type { Sprite } from "kontra";

export class Entity {
    id: number

    constructor(id: number) {
        this.id = id;
    }
}

export class Character {
    entity: Entity;
    sprite: Sprite;
    speed: Speed;

    constructor(entity: Entity, sprite: Sprite) {
        this.entity = entity;
        this.sprite = sprite;
        this.speed = new Speed(0, 100);
    }
}

export class Speed {
    private bottom_value = 0;
    private upper_value = 100;
    private current_value = 0;

    constructor(bv: number, uv: number) {
        this.bottom_value = bv;
        this.upper_value = uv;
        this.current_value = (uv - bv) / 2;
    }

    public set currentSpeed(speed: number) {
        if (speed < this.bottom_value) {
            this.current_value = speed;
        }

        if (speed > this.upper_value) {
            this.current_value = speed;
        }

        this.current_value = speed;
    }


    public get currentSpeed(): number {
        return this.current_value;
    }

    public get percentage(): number {
        return (this.current_value - this.bottom_value) / (this.upper_value - this.bottom_value);
    }
}
