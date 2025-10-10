import { Sprite } from "kontra";
import type { Entity } from "./entity";

export const CHARACTER_SPRITE_SIZE = { w: 17, h: 12, scale: 3 };

export class Character {
    entity: Entity;
    sprite: Sprite;
    hitbox: Sprite;
    speed: Speed;

    private smoothed = 0;
    private effective = 0;

    private smoothingAlpha = 0.25;
    private risePerSec = 1.0;
    private fallPerSec = 1.0;

    private epsilon = 0.02;
    accelPerSec = 0;
    trend: "accelerating" | "decelerating" | "steady" = "steady";

    private vy = 0;
    private gravity = 800;


    constructor(entity: Entity, sprite: Sprite) {
        this.entity = entity;
        this.sprite = sprite;
        this.speed = new Speed(0, 100);

        this.hitbox = Sprite({
            width: CHARACTER_SPRITE_SIZE.w * CHARACTER_SPRITE_SIZE.scale,
            height: CHARACTER_SPRITE_SIZE.h * CHARACTER_SPRITE_SIZE.scale,
            x: sprite.x,
            y: sprite.y,
            color: "#FF0000"
        })
    }

    updateCharacter = (canvasHeight: number, dt: number) => {
        let perc = Math.min(1, Math.max(0, this.speed.percentage));

        const prev = this.smoothed;

        this.smoothed += (perc - this.smoothed) * this.smoothingAlpha;

        this.accelPerSec = (this.smoothed - prev) / Math.max(dt, 1e-6);

        if (this.smoothed > this.effective) {
            const maxRise = this.risePerSec * dt;
            this.effective = Math.min(this.smoothed, this.effective + maxRise);
        } else {
            const maxFall = this.fallPerSec * dt;
            this.effective = Math.max(this.smoothed, this.effective - maxFall);
        }

        if (this.accelPerSec > this.epsilon) this.trend = "accelerating";
        else if (this.accelPerSec < -this.epsilon) this.trend = "decelerating";
        else this.trend = "steady";

        this.sprite.y = (1 - this.effective) * canvasHeight;
        console.log(this.sprite.y);
        this.sprite.update();
        this.hitbox.y = this.sprite.y;
        this.sprite.update();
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
        const ratio = (this.current_value - this.bottom_value) / (this.upper_value - this.bottom_value);

        return Math.min(1, Math.max(0, ratio))
    }
}

