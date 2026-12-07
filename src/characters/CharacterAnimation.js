// Procedural Bone & Cloth Animation Engine for Articulated Humanoids
export class CharacterAnimation {
  constructor(characterModel) {
    this.model = characterModel;
    this.bones = characterModel.bones || {};

    this.currentAnim = 'idle';
    this.animTime = 0;
    this.animDuration = 1.0;
    this.animData = null;

    this.isActionLocked = false;
  }

  playAction(name, duration = 0.45, data = null) {
    this.currentAnim = name;
    this.animTime = 0;
    this.animDuration = Math.max(0.1, duration);
    this.animData = data;
    this.isActionLocked = true;
  }

  setLoop(name) {
    if (this.isActionLocked) return;
    if (this.currentAnim !== name) {
      this.currentAnim = name;
      this.animTime = 0;
    }
  }

  update(delta) {
    if (!this.bones.pelvis) return;

    this.animTime += delta;
    const t = this.animTime;

    // Cape Wind Physics / Wave
    if (this.bones.capeMesh) {
      this.bones.capeMesh.rotation.x = -0.15 - Math.sin(t * 3.5) * 0.08;
      this.bones.capeMesh.rotation.y = Math.cos(t * 2.2) * 0.05;
    }

    if (this.isActionLocked) {
      const progress = Math.min(1.0, this.animTime / this.animDuration);
      this.applyActionPose(this.currentAnim, progress, this.animData);

      if (progress >= 1.0) {
        if (this.currentAnim === 'defeat') {
          // Keep the defeated boss fallen on their knees/ground, never stand back up
          return;
        }
        this.isActionLocked = false;
        this.currentAnim = 'idle';
        this.animTime = 0;
        this.resetPose();
      }
      return;
    }

    // Default Looping Animations
    if (this.currentAnim === 'run' || this.currentAnim === 'walk') {
      this.applyRunPose(t);
    } else if (this.currentAnim === 'block') {
      this.applyBlockPose(t);
    } else if (this.currentAnim === 'stagger') {
      this.applyStaggerPose(t);
    } else {
      this.applyIdlePose(t);
    }
  }

  resetPose() {
    const b = this.bones;
    if (!b.pelvis) return;

    b.pelvis.position.set(0, 1.0, 0);
    b.pelvis.rotation.set(0, 0, 0);

    b.spine.rotation.set(0, 0, 0);
    b.chest.rotation.set(0, 0, 0);
    b.neck.rotation.set(0, 0, 0);
    b.head.rotation.set(0, 0, 0);

    b.leftShoulder.rotation.set(0, 0, 0);
    b.leftUpperArm.rotation.set(0, 0, 0);
    b.leftForearm.rotation.set(0, 0, 0);

    b.rightShoulder.rotation.set(0, 0, 0);
    b.rightUpperArm.rotation.set(0, 0, 0);
    b.rightForearm.rotation.set(0, 0, 0);

    b.leftThigh.rotation.set(0, 0, 0);
    b.leftCalf.rotation.set(0, 0, 0);
    b.rightThigh.rotation.set(0, 0, 0);
    b.rightCalf.rotation.set(0, 0, 0);
  }

  // --- IDLE POSE ---
  applyIdlePose(t) {
    const b = this.bones;
    const breath = Math.sin(t * 2.0);

    b.pelvis.position.y = 1.0 + breath * 0.02;
    b.chest.rotation.x = breath * 0.03;

    // Shield arm raised in defensive stance facing opponent
    b.leftUpperArm.rotation.set(-0.25 + breath * 0.02, 0, -0.2);
    b.leftForearm.rotation.set(0.7, -0.2, 0);

    // Weapon arm ready, blade poised forward and up towards opponent
    b.rightUpperArm.rotation.set(-0.15 + breath * 0.02, 0, 0.2);
    b.rightForearm.rotation.set(0.75, 0.15, 0);

    // Legs planted
    b.leftThigh.rotation.set(0.08, 0, -0.05);
    b.rightThigh.rotation.set(-0.08, 0, 0.05);
  }

  // --- RUN / ADVANCE POSE ---
  applyRunPose(t) {
    const b = this.bones;
    const speed = 7.5;
    const cycle = t * speed;
    const sinCycle = Math.sin(cycle);

    b.pelvis.position.y = 1.0 + Math.abs(sinCycle) * 0.08;
    b.chest.rotation.y = -sinCycle * 0.12;

    // Legs moving forward towards -Z
    b.leftThigh.rotation.x = -sinCycle * 0.7;
    b.leftCalf.rotation.x = Math.max(0, sinCycle * 0.9);

    b.rightThigh.rotation.x = sinCycle * 0.7;
    b.rightCalf.rotation.x = Math.max(0, -sinCycle * 0.9);

    // Arms swinging forward
    b.leftUpperArm.rotation.x = sinCycle * 0.4 - 0.2;
    b.rightUpperArm.rotation.x = -sinCycle * 0.4 - 0.2;
  }

  // --- BLOCK POSE ---
  applyBlockPose(t) {
    const b = this.bones;
    b.pelvis.position.y = 0.92; // Crouched
    b.chest.rotation.x = -0.15;

    // Shield brought directly forward to cover chest
    b.leftUpperArm.rotation.set(-0.5, -0.2, -0.4);
    b.leftForearm.rotation.set(0.9, 0.6, 0);

    // Weapon tucked behind shield
    b.rightUpperArm.rotation.set(-0.35, 0.2, 0.3);
    b.rightForearm.rotation.set(0.8, -0.3, 0);

    b.leftThigh.rotation.x = 0.2;
    b.rightThigh.rotation.x = -0.2;
  }

  // --- STAGGER POSE ---
  applyStaggerPose(t) {
    const b = this.bones;
    const wobble = Math.sin(t * 6.0) * 0.1;
    b.pelvis.position.y = 0.88;
    b.pelvis.position.x = wobble;
    b.spine.rotation.z = wobble * 1.5;
    b.head.rotation.set(-0.3, wobble * 2.0, 0);

    // Arms hanging loosely
    b.leftUpperArm.rotation.set(0.2, 0, -0.4);
    b.rightUpperArm.rotation.set(0.2, 0, 0.4);
  }

  // --- ACTION ATTACK & DODGE POSES ---
  applyActionPose(anim, progress, data) {
    const b = this.bones;

    switch (anim) {
      case 'slash_left_to_right': {
        // Swing from player's left to right across opponent
        const swing = Math.sin(progress * Math.PI);
        b.chest.rotation.y = 0.4 - progress * 0.8;
        b.rightUpperArm.rotation.set(-0.3, -0.4 + progress * 1.0, 0.4 - swing * 0.4);
        b.rightForearm.rotation.set(0.7 - swing * 0.3, 0.2, 0);
        break;
      }
      case 'slash_right_to_left': {
        // Swing from player's right to left across opponent
        const swing = Math.sin(progress * Math.PI);
        b.chest.rotation.y = -0.4 + progress * 0.8;
        b.rightUpperArm.rotation.set(-0.3, 0.4 - progress * 1.0, -0.4 + swing * 0.4);
        b.rightForearm.rotation.set(0.7 - swing * 0.3, -0.2, 0);
        break;
      }
      case 'slash_high_to_low': {
        // Overhead downward strike
        const chop = progress < 0.4 ? progress / 0.4 : 1.0 - (progress - 0.4) / 0.6;
        b.chest.rotation.x = 0.2 - progress * 0.4;
        b.rightUpperArm.rotation.set(-1.2 + progress * 1.4, 0, 0.2);
        b.rightForearm.rotation.set(0.4 + chop * 0.6, 0, 0);
        b.pelvis.position.y = 1.0 - chop * 0.15;
        break;
      }
      case 'slash_low_to_high': {
        // Uppercut slash upward
        b.chest.rotation.x = -0.2 + progress * 0.4;
        b.rightUpperArm.rotation.set(0.4 - progress * 1.4, 0, 0.2);
        b.rightForearm.rotation.set(0.8 - progress * 0.4, 0, 0);
        break;
      }
      case 'dodge_left': {
        const lean = Math.sin(progress * Math.PI);
        b.pelvis.position.x = -lean * 0.85;
        b.pelvis.rotation.z = lean * 0.3;
        break;
      }
      case 'dodge_right': {
        const lean = Math.sin(progress * Math.PI);
        b.pelvis.position.x = lean * 0.85;
        b.pelvis.rotation.z = -lean * 0.3;
        break;
      }
      case 'dodge_back': {
        const lean = Math.sin(progress * Math.PI);
        b.pelvis.position.z = lean * 0.7;
        b.chest.rotation.x = -lean * 0.35;
        break;
      }
      case 'parry_deflect': {
        const clash = Math.sin(progress * Math.PI);
        b.rightUpperArm.rotation.set(-0.6, 0, -0.5 * clash);
        b.rightForearm.rotation.set(0.9, 0.4 * clash, 0);
        b.chest.rotation.y = -0.25 * clash;
        break;
      }
      case 'hit_react': {
        const flinch = Math.sin(progress * Math.PI);
        b.chest.rotation.x = 0.3 * flinch;
        b.head.rotation.x = 0.4 * flinch;
        b.pelvis.position.z = 0.25 * flinch;
        break;
      }
      case 'defeat': {
        // Fall to knees and collapse
        b.pelvis.position.y = 1.0 - progress * 0.75;
        b.pelvis.position.z = -progress * 0.4;
        b.chest.rotation.x = -progress * 0.6;
        b.head.rotation.x = -progress * 0.5;
        b.leftThigh.rotation.x = progress * 1.4;
        b.rightThigh.rotation.x = progress * 1.4;
        break;
      }
    }
  }
}
