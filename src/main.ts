import kontra, { imageAssets } from 'kontra';
//import { Entity } from './entity';
import './style.css'
import { World } from './world';
import { retrieveBikeIds } from './api';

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
        world.push_packet({ id: entity.id, speed: Math.random() * 100 })
    })

}, 100)

world.start();
