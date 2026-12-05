import AbstractControls, { type MouseButtons } from "./AbstractControls";
import * as THREE from "three";

export default class TargetControls extends AbstractControls {
    private _target: THREE.Object3D;

    constructor(target: THREE.Object3D, dom: HTMLCanvasElement) {
        const camera = new THREE.PerspectiveCamera(
            45,
            dom.width / dom.height,
            0.1,
            100,
        );
        camera.position.copy(target.position);
        super(camera, dom);

        this._target = target;
        this._camera.quaternion.copy(target.quaternion).invert();
        this._camera.getWorldDirection(this._direction);
        this._controls.target.copy(this._camera.position).add(this._direction);
        this._controls.update();

        this.setupEvents();
    }

    protected keyEvent(delta: number) {
        this.handleFlyThroughKeys(delta);
    }

    public update(delta: number) {
        this.keyEvent(delta);
        this._controls.update();
        this._target.quaternion.copy(this._camera.quaternion).invert();
    }
}
