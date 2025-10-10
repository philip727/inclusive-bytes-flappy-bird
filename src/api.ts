import { Entity } from "./entity";

// Retrieves all connected bikes
export const retrieveBikeIds = (): Array<Entity> => {
    const amount = Math.random() * 1;

    let entities = [];
    for (let i = 0; i < amount; i++) {
        entities.push(new Entity(i))
    }

    return entities;
}

export type BikePacket = {
    id: number;
    speed: number;
}
