import kontra, { imageAssets, initKeys } from 'kontra';
//import { Entity } from './entity';
import './style.css'
import { World } from './world';
import { retrieveBikeIds } from './api';

export const DEBUG = true;
export let DEBUG_SPEED = 50;

export const addDebugSpeed = (val: number) => {
    DEBUG_SPEED += val
}

export const remDebugSpeed = (val: number) => {
    DEBUG_SPEED -= val
}

initKeys();

await kontra.load(
    "assets/pipe.png",
    "assets/pipe-head-top.png",
    "assets/pipe-head-bottom.png",
    "assets/floor.png",
    "assets/floor2.png",
    "assets/player_default.png"
);

const pipeImg = imageAssets["assets/pipe.png"];
console.log(pipeImg);

const canvas = document.getElementById("game") as HTMLCanvasElement;
const world = new World({ canvas: canvas, fps: 60 });

let entities = retrieveBikeIds();

entities.forEach(entity => {
    world.addCharacterToWorldFromEntity(entity);
});

setInterval(() => {
    entities.forEach(entity => {
        world.push_packet({ id: entity.id, speed: DEBUG_SPEED })
    })

}, 100)

world.start();
