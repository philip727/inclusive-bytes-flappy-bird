import { GameLoop, imageAssets, init, Sprite } from "kontra";
import { Character, Entity } from "./entity";
import type { BikePacket } from "./api";
import { PIPE_WIDTH, PipeFactory } from "./pipe";
import { Floor } from "./floor";

export type WorldParams = {
    canvas: HTMLCanvasElement,
    fps?: number;

}

export type GridParams = Partial<{
    originX: number;
    originY: number;
    cellW: number;
    cellH: number;
    gapX: number;
    gapY: number;
    rowsPerCol: number,
}>

class SpawnGrid {
    originX = 80;
    originY = 40;
    cellW = 32;
    cellH = 32;
    gapX = 32;
    gapY = 32;
    rowsPerCol = 6;

    constructor(params: GridParams = {}) {
        Object.assign(this, params);
    }

    getGridPositionByIndex(index: number) {
        const row = index % this.rowsPerCol;
        const col = Math.floor(index / this.rowsPerCol);

        return {
            x: this.originX + col * (this.cellW + this.gapX),
            y: this.originY + row * (this.cellH + this.gapY),
        }
    }
}

export class World {
    private loop: GameLoop;
    private canvas: HTMLCanvasElement;
    private context: CanvasRenderingContext2D;
    private spawnGrid: SpawnGrid;
    private characters: Record<number, Character>;
    private pipeFactory: PipeFactory = new PipeFactory();
    private floor: Floor;

    constructor(opts: WorldParams, spawnGridOpts: GridParams = {}) {
        const { canvas, fps = 60 } = opts;

        const { context } = init(canvas);

        this.canvas = canvas;
        this.context = context;
        this.loop = GameLoop({ update: this.update, render: this.render, fps });
        this.characters = {};
        this.spawnGrid = new SpawnGrid(spawnGridOpts);
        this.floor = new Floor(canvas.width, canvas.height);
    }

    private update = (dt: number) => {
        this.floor.resetPositionsOfFloor();
        this.pipeFactory.runFactoryUpdate(dt, this.canvas.width + PIPE_WIDTH, this.canvas.height);

        Object.values(this.characters).forEach(character => {
            const targetY = character.speed.percentage * this.canvas.height;
            // lerp to new target x at x% each frame
            character.sprite.y += (targetY - character.sprite.y) * 0.05;

            character.sprite.update();
        });

        this.floor.update();
    }

    private render = () => {
        this.context.fillStyle = '#FFB5E2';
        this.context.fillRect(0, 0, this.canvas.width, this.canvas.height);

        Object.values(this.characters).forEach(character => {
            character.sprite.render();
        });

        this.pipeFactory.pipes.forEach(pipe => {
            pipe.render();
        });

        this.floor.render();
    }


    addCharacterToWorldFromEntity = (
        entity: Entity,
    ) => {
        const { x, y } = this.spawnGrid.getGridPositionByIndex(entity.id);
        const sprite = Sprite({
            x,
            y,
            width: 17,
            height: 12,
            scaleY: 3,
            scaleX: 3,
            dx: 0,
            dy: 0,
            image: imageAssets["assets/player_default.png"]
        })

        let character = new Character(entity, sprite);
        this.characters[entity.id] = character;
    }

    push_packet = ({ id, speed }: BikePacket) => {
        const character = this.characters[id];
        if (!character) return;
        character.speed.currentSpeed = speed;
    }

    start() { this.loop.start(); }
    stop() { this.loop.stop(); }
}
