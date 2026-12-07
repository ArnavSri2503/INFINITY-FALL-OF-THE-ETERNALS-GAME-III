// Cinematic Camera Controller — Infinity Blade spec
// Distance: 6.0u, Height: 2.1u, Side offset: 0.65u, Pitch: -12°, FOV: 45°, LookAt: 1.5u
import * as THREE from 'three';

// Unit scale: 1 unit = 100 cm
// Camera: lower down (145 cm), further right (135 cm), angled inward to cover both fighters
const COMBAT_SIDE_OFFSET = 1.35;  // 135 cm right of duel axis
const COMBAT_DISTANCE    = 5.6;   // 560 cm back
const COMBAT_HEIGHT      = 1.45;  // 145 cm above ground (player upper-chest level)
const COMBAT_LOOKAT_Y    = 1.40;  // 140 cm
const COMBAT_FOV         = 50;    // Wider field of view to comfortably encompass both fighters

const POS_LERP  = 4.0;
const ROT_LERP  = 5.0;
const FOV_LERP  = 3.0;
const TRANS_DUR = 0.65; // seconds

export class CameraController {
  constructor(camera) {
    this.camera = camera;

    this.currentPos    = new THREE.Vector3(COMBAT_SIDE_OFFSET, COMBAT_HEIGHT, COMBAT_DISTANCE);
    this.targetPos     = this.currentPos.clone();
    this.currentLookAt = new THREE.Vector3(0.15, COMBAT_LOOKAT_Y, 0);
    this.targetLookAt  = new THREE.Vector3(0.15, COMBAT_LOOKAT_Y, 0);

    this.mode = 'world';
    this.isTransitioning = false;
    this.transitionDuration = TRANS_DUR;
    this.transitionTime = 0;
    this.startPos    = new THREE.Vector3();
    this.startLookAt = new THREE.Vector3();

    // Shake
    this.shakeIntensity = 0;
    this.shakeDecay = 7.0;

    // Hit-Stop
    this.hitStopDuration = 0;

    // Orbit (menu)
    this.orbitAngle = 0;

    // FOV management
    this.targetFov  = COMBAT_FOV;
    this.currentFov = COMBAT_FOV;
    this.camera.fov = COMBAT_FOV;
    this.camera.updateProjectionMatrix();
  }

  // --- helpers ---

  setMode(mode, options = {}) {
    this.mode = mode;

    if (mode === 'combat') {
      const scale = options.enemyScale || 1.15;
      const playerPos = options.playerPos;
      const enemyPos = options.enemyPos;

      const pz = (playerPos && typeof playerPos.z === 'number') ? playerPos.z : 3.2;
      const px = (playerPos && typeof playerPos.x === 'number') ? playerPos.x : 0;
      const ez = (enemyPos && typeof enemyPos.z === 'number') ? enemyPos.z : -3.2;
      const ex = (enemyPos && typeof enemyPos.x === 'number') ? enemyPos.x : 0;
      const midZ = (pz + ez) / 2;
      const midX = (px + ex) / 2;

      // Adaptive framing: distance, height, and FOV expand so large & giant bosses remain fully in frame
      const extraDist = Math.max(0, (scale - 1.0) * 1.85);
      const extraHeight = Math.max(0, (scale - 1.0) * 0.45);
      const extraLookAtY = Math.max(0, (scale - 1.0) * 0.55);
      const targetFov = Math.min(58, COMBAT_FOV + Math.max(0, (scale - 1.0) * 3.5));

      const camX = px + COMBAT_SIDE_OFFSET;
      const camY = COMBAT_HEIGHT + extraHeight;
      const camZ = pz + 2.8 + extraDist;

      this.setTarget(
        [camX, camY, camZ],
        [midX + 0.15, COMBAT_LOOKAT_Y + extraLookAtY, midZ],
        TRANS_DUR
      );
      this.setFov(targetFov);
    } else if (mode === 'inspect') {
      const p = options.playerPos || new THREE.Vector3(0, 0, 2);
      // Offset camera to the right by +1.25 units so the character at X=px renders directly in the left viewport pane (~24% screen width)
      this.setTarget(
        [p.x + 1.25, p.y + 1.35, p.z + 3.2],
        [p.x + 1.25, p.y + 1.25, p.z],
        0.5
      );
      this.setFov(45);
    } else if (mode === 'menu') {
      this.setFov(50);
    } else if (mode === 'world') {
      this.setFov(55);
    }

    if (options.pos) this.setTarget(options.pos, options.lookAt, options.duration || TRANS_DUR);
  }

  setTarget(pos, lookAt, duration = TRANS_DUR) {
    this.startPos.copy(this.currentPos);
    this.startLookAt.copy(this.currentLookAt);

    this.targetPos.set(pos[0], pos[1], pos[2]);
    this.targetLookAt.set(lookAt[0], lookAt[1], lookAt[2]);

    this.transitionDuration = Math.max(0.01, duration);
    this.transitionTime = 0;
    this.isTransitioning = true;
  }

  setFov(fov) {
    this.targetFov = fov;
  }

  triggerShake(intensity = 0.25) {
    this.shakeIntensity = Math.min(0.8, this.shakeIntensity + intensity);
  }

  triggerHitStop(durationSec = 0.075) {
    this.hitStopDuration = durationSec;
  }

  update(delta) {
    // Hit-stop freeze
    if (this.hitStopDuration > 0) {
      this.hitStopDuration -= delta;
      return true;
    }

    // --- Position transition (easeInOutCubic for smooth cinematic feel) ---
    if (this.isTransitioning) {
      this.transitionTime += delta;
      const t = Math.min(1.0, this.transitionTime / this.transitionDuration);
      const ease = t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;

      this.currentPos.lerpVectors(this.startPos, this.targetPos, ease);
      this.currentLookAt.lerpVectors(this.startLookAt, this.targetLookAt, ease);

      if (t >= 1.0) this.isTransitioning = false;
    } else {
      // Smooth spring lerp — position interpolation speed 4.0
      this.currentPos.lerp(this.targetPos, Math.min(1, delta * POS_LERP));
      this.currentLookAt.lerp(this.targetLookAt, Math.min(1, delta * ROT_LERP));
    }

    // --- FOV interpolation speed 3.0 ---
    if (Math.abs(this.currentFov - this.targetFov) > 0.05) {
      this.currentFov += (this.targetFov - this.currentFov) * Math.min(1, delta * FOV_LERP);
      this.camera.fov = this.currentFov;
      this.camera.updateProjectionMatrix();
    }

    // --- Menu orbit ---
    if (this.mode === 'menu') {
      this.orbitAngle += delta * 0.14;
      const r = 5.0;
      this.currentPos.x = Math.sin(this.orbitAngle) * r;
      this.currentPos.z = Math.cos(this.orbitAngle) * r;
      this.currentPos.y = 1.8;
      this.targetPos.copy(this.currentPos);
    }

    // --- Apply shake (minimal — per spec) ---
    const shakeOffset = new THREE.Vector3();
    if (this.shakeIntensity > 0) {
      shakeOffset.set(
        (Math.random() - 0.5) * this.shakeIntensity * 0.18,
        (Math.random() - 0.5) * this.shakeIntensity * 0.14,
        0
      );
      this.shakeIntensity = Math.max(0, this.shakeIntensity - this.shakeDecay * delta);
    }

    // --- Collision avoidance — clamp camera above ground ---
    const finalPos = this.currentPos.clone().add(shakeOffset);
    finalPos.y = Math.max(0.5, finalPos.y);

    this.camera.position.copy(finalPos);
    this.camera.lookAt(this.currentLookAt);

    return false;
  }
}
