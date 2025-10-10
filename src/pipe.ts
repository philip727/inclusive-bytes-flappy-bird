import { imageAssets, Sprite } from "kontra";
import { DEBUG } from "./main";

export const PIPE_WIDTH = 48;
export const PIPE_HEAD_HEIGHT = 12;

export class PipeSpawner {
    pipes: Array<Pipe> = [];
    pipeSpawnDelay = 3;
    curDelayTime = 0;

    maxTopPipeY = 300;
    minPipeHeight = 200;
    maxPipeHeight = 300;

    constructor() {
    }

    shouldSpawnPipe = (dt: number): boolean => {
        this.curDelayTime += dt;

        if (this.curDelayTime >= this.pipeSpawnDelay) {
            this.curDelayTime = 0;
            return true;
        }

        return false;
    }

    spawnNewPipe = (spawnX: number, canvasHeight: number) => {
        this.pipes.push(new Pipe(this.genTopPipeY(), this.genPipeHeight(), spawnX, canvasHeight));
    }

    removeOffScreenPipes = () => {
        for (let i = 0; i < this.pipes.length; i++) {
            const pipe = this.pipes[i];

            if (pipe.topPipe.x + pipe.width < 0) {
                this.pipes.splice(i, 1);
            }
        }
    }

    update = (dt: number, spawnX: number, canvasHeight: number) => {
        if (this.shouldSpawnPipe(dt)) {
            this.spawnNewPipe(spawnX, canvasHeight);
        }

        this.pipes.forEach(pipe => {
            pipe.update();
        });

        this.removeOffScreenPipes();
    }

    private genPipeHeight = (): number => {
        return Math.random() * (this.maxPipeHeight - this.minPipeHeight) + this.minPipeHeight;
    }

    private genTopPipeY = (): number => {
        return Math.random() * (this.maxTopPipeY - 20) + 20;
    }
}

export class Pipe {
    topPipe: Sprite;
    topPipeHead: Sprite;
    bottomPipe: Sprite;
    bottomPipeHead: Sprite;
    private pipeSpeed = 2;
    width = PIPE_WIDTH;

    hitboxTop: Sprite;
    hitboxBottom: Sprite;
    private collisionWOffset = 12;
    private collisionXOffset = this.collisionWOffset / 2; 

    update = () => {
        this.topPipe.update();
        this.bottomPipe.update();
        this.topPipeHead.update();
        this.bottomPipeHead.update();
        if (DEBUG) {
            this.hitboxTop.update();
            this.hitboxBottom.update();
        }
    }

    render = () => {
        this.topPipe.render();
        this.bottomPipe.render();
        this.topPipeHead.render();
        this.bottomPipeHead.render();
        if (DEBUG) {
            this.hitboxTop.render();
            this.hitboxBottom.render();
        }
    }

    constructor(topY: number, gapH: number, spawnX: number, canvasHeight: number) {
        let pipeImg = imageAssets["assets/pipe.png"];

        const nativeW = pipeImg.width;
        const nativeH = pipeImg.height;

        // scale factors to force desired on-screen size
        const scaleX = this.width / nativeW;
        const topScaleY = topY / nativeH;
        const bottomHeight = canvasHeight - (topY + gapH);
        const bottomScaleY = bottomHeight / nativeH;

        this.hitboxTop = Sprite({
            x: spawnX + this.collisionXOffset,
            y: 0,
            width: PIPE_WIDTH - this.collisionWOffset,
            height: topY,
            color: "#00FF00",
            dx: -this.pipeSpeed,
        });

        this.hitboxBottom = Sprite({
            x: spawnX + this.collisionXOffset,
            y: topY + gapH,
            width: PIPE_WIDTH - this.collisionWOffset,
            height: bottomHeight,
            color: "#00FF00",
            dx: -this.pipeSpeed,
        });

        this.topPipe = Sprite({
            scaleX,
            scaleY: topScaleY,
            x: spawnX,
            y: 0,
            dx: -this.pipeSpeed,
            image: imageAssets["assets/pipe.png"],
        })

        this.bottomPipe = Sprite({
            scaleX,
            scaleY: bottomScaleY,
            x: spawnX,
            y: topY + gapH,
            dx: -this.pipeSpeed,
            image: imageAssets["assets/pipe.png"],
        })

        this.topPipeHead = Sprite({
            width: this.width,
            height: PIPE_HEAD_HEIGHT,
            y: topY - PIPE_HEAD_HEIGHT,
            x: spawnX,
            dx: -this.pipeSpeed,
            image: imageAssets["assets/pipe-head-top.png"],
        })

        this.bottomPipeHead = Sprite({
            width: this.width,
            height: PIPE_HEAD_HEIGHT,
            x: spawnX,
            y: topY + gapH,
            dx: -this.pipeSpeed,
            image: imageAssets["assets/pipe-head-bottom.png"],
        })
    }
}
