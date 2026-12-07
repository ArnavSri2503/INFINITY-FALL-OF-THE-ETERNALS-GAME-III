// 3D Procedural Mesh, Material & Environment Generator for Three.js
import * as THREE from 'three';

export class ModelFactory {
  constructor() {
    this.textures = {};
    this.materials = {};
    this.initProceduralTextures();
  }

  // --- PROCEDURAL TEXTURES ---
  initProceduralTextures() {
    this.textures.steelNoise = this.createNoiseTexture(128, 128, '#70757d', '#9aa0a6');
    this.textures.goldTrim = this.createFiligreeTexture(128, 128, '#8c6d23', '#ffd700');
    this.textures.stoneTile = this.createStoneTexture(256, 256, '#282b30', '#454a52');
    this.textures.marble = this.createStoneTexture(256, 256, '#c4c0b5', '#ded9cb');
    this.textures.woodPlanks = this.createNoiseTexture(128, 128, '#3b281a', '#543d2b');
    this.textures.runeGlow = this.createRuneTexture(128, 128, '#00ffff');
  }

  createNoiseTexture(w, h, color1, color2) {
    const canvas = document.createElement('canvas');
    canvas.width = w;
    canvas.height = h;
    const ctx = canvas.getContext('2d');
    ctx.fillStyle = color1;
    ctx.fillRect(0, 0, w, h);

    const imgData = ctx.getImageData(0, 0, w, h);
    for (let i = 0; i < imgData.data.length; i += 4) {
      const v = (Math.random() - 0.5) * 45;
      imgData.data[i] = Math.min(255, Math.max(0, imgData.data[i] + v));
      imgData.data[i + 1] = Math.min(255, Math.max(0, imgData.data[i + 1] + v));
      imgData.data[i + 2] = Math.min(255, Math.max(0, imgData.data[i + 2] + v));
    }
    ctx.putImageData(imgData, 0, 0);

    const texture = new THREE.CanvasTexture(canvas);
    texture.wrapS = THREE.RepeatWrapping;
    texture.wrapT = THREE.RepeatWrapping;
    return texture;
  }

  createFiligreeTexture(w, h, baseColor, goldColor) {
    const canvas = document.createElement('canvas');
    canvas.width = w;
    canvas.height = h;
    const ctx = canvas.getContext('2d');
    ctx.fillStyle = baseColor;
    ctx.fillRect(0, 0, w, h);

    ctx.strokeStyle = goldColor;
    ctx.lineWidth = 4;
    ctx.strokeRect(4, 4, w - 8, h - 8);

    ctx.beginPath();
    ctx.arc(w / 2, h / 2, w / 4, 0, Math.PI * 2);
    ctx.stroke();

    const texture = new THREE.CanvasTexture(canvas);
    texture.wrapS = THREE.RepeatWrapping;
    texture.wrapT = THREE.RepeatWrapping;
    return texture;
  }

  createStoneTexture(w, h, c1, c2) {
    const canvas = document.createElement('canvas');
    canvas.width = w;
    canvas.height = h;
    const ctx = canvas.getContext('2d');
    ctx.fillStyle = c1;
    ctx.fillRect(0, 0, w, h);

    ctx.fillStyle = c2;
    for (let i = 0; i < 40; i++) {
      const x = Math.random() * w;
      const y = Math.random() * h;
      const s = 10 + Math.random() * 30;
      ctx.fillRect(x, y, s, s);
    }
    const texture = new THREE.CanvasTexture(canvas);
    texture.wrapS = THREE.RepeatWrapping;
    texture.wrapT = THREE.RepeatWrapping;
    texture.repeat.set(4, 4);
    return texture;
  }

  createRuneTexture(w, h, color) {
    const canvas = document.createElement('canvas');
    canvas.width = w;
    canvas.height = h;
    const ctx = canvas.getContext('2d');
    ctx.fillStyle = '#000000';
    ctx.fillRect(0, 0, w, h);

    ctx.strokeStyle = color;
    ctx.lineWidth = 3;
    ctx.beginPath();
    ctx.moveTo(w * 0.5, h * 0.1);
    ctx.lineTo(w * 0.9, h * 0.5);
    ctx.lineTo(w * 0.5, h * 0.9);
    ctx.lineTo(w * 0.1, h * 0.5);
    ctx.closePath();
    ctx.stroke();

    const texture = new THREE.CanvasTexture(canvas);
    return texture;
  }

  // --- ARTICULATED HUMANOID CHARACTER BUILDER ---
  createCharacterModel(options = {}) {
    const root = new THREE.Group();
    root.name = 'character_root';

    const armorColor = options.armorColor || 0x5a6370;
    const trimColor = options.trimColor || 0x8ea2b8;
    const capeColor = options.capeColor || 0x223344;
    const glowColor = options.glowColor || 0x4488bb;
    const roughness = options.roughness !== undefined ? options.roughness : 0.45;
    const metalness = options.metalness !== undefined ? options.metalness : 0.85;

    // Materials
    const plateMat = new THREE.MeshStandardMaterial({
      color: armorColor,
      roughness: roughness,
      metalness: metalness,
      map: this.textures.steelNoise
    });

    const trimMat = new THREE.MeshStandardMaterial({
      color: trimColor,
      roughness: 0.3,
      metalness: 0.95
    });

    const jointMat = new THREE.MeshStandardMaterial({
      color: 0x1a1a1f,
      roughness: 0.8,
      metalness: 0.2
    });

    const capeMat = new THREE.MeshStandardMaterial({
      color: capeColor,
      roughness: 0.9,
      metalness: 0.1,
      side: THREE.DoubleSide
    });

    const glowMat = new THREE.MeshBasicMaterial({
      color: glowColor
    });

    // --- HIERARCHY ---
    // Pelvis / Hips
    const pelvis = new THREE.Group();
    pelvis.position.y = 1.0;
    root.add(pelvis);

    const pelvisMesh = new THREE.Mesh(new THREE.CylinderGeometry(0.24, 0.2, 0.22, 8), plateMat);
    pelvisMesh.castShadow = true;
    pelvis.add(pelvisMesh);

    // Faulds / Tassets (waist armor plates)
    const fauldsFront = new THREE.Mesh(new THREE.BoxGeometry(0.36, 0.3, 0.08), trimMat);
    fauldsFront.position.set(0, -0.12, -0.18);
    fauldsFront.rotation.x = -0.2;
    fauldsFront.castShadow = true;
    pelvis.add(fauldsFront);

    // Spine
    const spine = new THREE.Group();
    spine.position.y = 0.15;
    pelvis.add(spine);

    const spineMesh = new THREE.Mesh(new THREE.CylinderGeometry(0.18, 0.22, 0.28, 8), jointMat);
    spine.add(spineMesh);

    // Chest / Torso
    const chest = new THREE.Group();
    chest.position.y = 0.25;
    spine.add(chest);

    // Cuirass (Breastplate)
    const cuirass = new THREE.Mesh(new THREE.CylinderGeometry(0.34, 0.22, 0.45, 8), plateMat);
    cuirass.castShadow = true;
    chest.add(cuirass);

    // Chest Emblem / Ribbing
    const crestPlate = new THREE.Mesh(new THREE.BoxGeometry(0.22, 0.3, 0.1), trimMat);
    crestPlate.position.set(0, 0.05, -0.15);
    chest.add(crestPlate);

    if (options.glowColor) {
      const coreRune = new THREE.Mesh(new THREE.BoxGeometry(0.08, 0.12, 0.12), glowMat);
      coreRune.position.set(0, 0.08, -0.16);
      chest.add(coreRune);
    }

    // Cape (billowing behind chest towards +Z)
    const capeGeo = new THREE.PlaneGeometry(0.8, 1.4, 4, 8);
    const capeMesh = new THREE.Mesh(capeGeo, capeMat);
    capeMesh.position.set(0, 0.1, 0.22);
    capeMesh.rotation.x = -0.15;
    capeMesh.castShadow = true;
    chest.add(capeMesh);

    // Neck
    const neck = new THREE.Group();
    neck.position.y = 0.3;
    chest.add(neck);

    const neckMesh = new THREE.Mesh(new THREE.CylinderGeometry(0.1, 0.12, 0.14, 8), jointMat);
    neck.add(neckMesh);

    // Head Anchor
    const head = new THREE.Group();
    head.position.y = 0.14;
    neck.add(head);

    // Construct Helmet / Head
    const helmet = this.createHelmetMesh(options.helmetType || 'greathelm', plateMat, trimMat, glowMat, options);
    head.add(helmet);

    // Shoulders & Arms
    // Left Shoulder
    const leftShoulder = new THREE.Group();
    leftShoulder.position.set(-0.38, 0.18, 0);
    chest.add(leftShoulder);

    // Left Pauldron (Layered curved plate)
    const lPauldron = new THREE.Mesh(new THREE.SphereGeometry(0.18, 8, 8, 0, Math.PI * 2, 0, Math.PI * 0.6), plateMat);
    lPauldron.scale.set(1.2, 1.4, 1.2);
    lPauldron.rotation.z = 0.4;
    lPauldron.castShadow = true;
    leftShoulder.add(lPauldron);

    const leftUpperArm = new THREE.Group();
    leftUpperArm.position.y = -0.15;
    leftShoulder.add(leftUpperArm);

    const lUpperArmMesh = new THREE.Mesh(new THREE.CylinderGeometry(0.1, 0.08, 0.3, 8), plateMat);
    lUpperArmMesh.position.y = -0.12;
    lUpperArmMesh.castShadow = true;
    leftUpperArm.add(lUpperArmMesh);

    const leftForearm = new THREE.Group();
    leftForearm.position.y = -0.28;
    leftUpperArm.add(leftForearm);

    const lForearmMesh = new THREE.Mesh(new THREE.CylinderGeometry(0.09, 0.07, 0.32, 8), plateMat);
    lForearmMesh.position.y = -0.14;
    lForearmMesh.castShadow = true;
    leftForearm.add(lForearmMesh);

    // Left Hand (Shield Mount)
    const leftHand = new THREE.Group();
    leftHand.position.y = -0.32;
    leftForearm.add(leftHand);

    const lHandMesh = new THREE.Mesh(new THREE.BoxGeometry(0.08, 0.1, 0.1), trimMat);
    leftHand.add(lHandMesh);

    // Shield Mount Point (Shield held on left forearm facing forward towards -Z)
    const shieldMount = new THREE.Group();
    shieldMount.name = 'shield_mount';
    shieldMount.position.set(-0.06, 0, -0.08);
    shieldMount.rotation.set(-0.4, Math.PI, 0);
    leftHand.add(shieldMount);

    // Right Shoulder
    const rightShoulder = new THREE.Group();
    rightShoulder.position.set(0.38, 0.18, 0);
    chest.add(rightShoulder);

    // Right Pauldron
    const rPauldron = new THREE.Mesh(new THREE.SphereGeometry(0.18, 8, 8, 0, Math.PI * 2, 0, Math.PI * 0.6), plateMat);
    rPauldron.scale.set(1.2, 1.4, 1.2);
    rPauldron.rotation.z = -0.4;
    rPauldron.castShadow = true;
    rightShoulder.add(rPauldron);

    const rightUpperArm = new THREE.Group();
    rightUpperArm.position.y = -0.15;
    rightShoulder.add(rightUpperArm);

    const rUpperArmMesh = new THREE.Mesh(new THREE.CylinderGeometry(0.1, 0.08, 0.3, 8), plateMat);
    rUpperArmMesh.position.y = -0.12;
    rUpperArmMesh.castShadow = true;
    rightUpperArm.add(rUpperArmMesh);

    const rightForearm = new THREE.Group();
    rightForearm.position.y = -0.28;
    rightUpperArm.add(rightForearm);

    const rForearmMesh = new THREE.Mesh(new THREE.CylinderGeometry(0.09, 0.07, 0.32, 8), plateMat);
    rForearmMesh.position.y = -0.14;
    rForearmMesh.castShadow = true;
    rightForearm.add(rForearmMesh);

    // Right Hand (Weapon Mount)
    const rightHand = new THREE.Group();
    rightHand.position.y = -0.32;
    rightForearm.add(rightHand);

    const rHandMesh = new THREE.Mesh(new THREE.BoxGeometry(0.08, 0.1, 0.1), trimMat);
    rightHand.add(rHandMesh);

    // Weapon Mount Point (Sword gripped firmly in fist, blade extending up & forward out of knuckles)
    const weaponMount = new THREE.Group();
    weaponMount.name = 'weapon_mount';
    weaponMount.position.set(0, 0.2, 0);
    weaponMount.rotation.set(-1.6, 0, 0);
    rightHand.add(weaponMount);

    // Legs
    // Left Leg
    const leftThigh = new THREE.Group();
    leftThigh.position.set(-0.16, -0.12, 0);
    pelvis.add(leftThigh);

    const lThighMesh = new THREE.Mesh(new THREE.CylinderGeometry(0.12, 0.09, 0.42, 8), plateMat);
    lThighMesh.position.y = -0.2;
    lThighMesh.castShadow = true;
    leftThigh.add(lThighMesh);

    const leftCalf = new THREE.Group();
    leftCalf.position.y = -0.42;
    leftThigh.add(leftCalf);

    const lCalfMesh = new THREE.Mesh(new THREE.CylinderGeometry(0.1, 0.08, 0.42, 8), plateMat);
    lCalfMesh.position.y = -0.2;
    lCalfMesh.castShadow = true;
    leftCalf.add(lCalfMesh);

    const lFoot = new THREE.Mesh(new THREE.BoxGeometry(0.12, 0.09, 0.24), trimMat);
    lFoot.position.set(0, -0.42, -0.06);
    lFoot.castShadow = true;
    leftCalf.add(lFoot);

    // Right Leg
    const rightThigh = new THREE.Group();
    rightThigh.position.set(0.16, -0.12, 0);
    pelvis.add(rightThigh);

    const rThighMesh = new THREE.Mesh(new THREE.CylinderGeometry(0.12, 0.09, 0.42, 8), plateMat);
    rThighMesh.position.y = -0.2;
    rThighMesh.castShadow = true;
    rightThigh.add(rThighMesh);

    const rightCalf = new THREE.Group();
    rightCalf.position.y = -0.42;
    rightThigh.add(rightCalf);

    const rCalfMesh = new THREE.Mesh(new THREE.CylinderGeometry(0.1, 0.08, 0.42, 8), plateMat);
    rCalfMesh.position.y = -0.2;
    rCalfMesh.castShadow = true;
    rightCalf.add(rCalfMesh);

    const rFoot = new THREE.Mesh(new THREE.BoxGeometry(0.12, 0.09, 0.24), trimMat);
    rFoot.position.set(0, -0.42, -0.06);
    rFoot.castShadow = true;
    rightCalf.add(rFoot);

    // Expose rig nodes for procedural animation
    root.bones = {
      root,
      pelvis,
      spine,
      chest,
      neck,
      head,
      leftShoulder,
      leftUpperArm,
      leftForearm,
      leftHand,
      shieldMount,
      rightShoulder,
      rightUpperArm,
      rightForearm,
      rightHand,
      weaponMount,
      leftThigh,
      leftCalf,
      rightThigh,
      rightCalf,
      capeMesh
    };

    return root;
  }

  // --- HELMET MESH GENERATOR ---
  createHelmetMesh(type, plateMat, trimMat, glowMat, options = {}) {
    const group = new THREE.Group();

    // Base Dome
    const dome = new THREE.Mesh(new THREE.SphereGeometry(0.16, 12, 12), plateMat);
    dome.scale.set(1.0, 1.15, 1.1);
    dome.castShadow = true;
    group.add(dome);

    // Visor Vision Slit (facing forward towards -Z)
    const visorMesh = new THREE.Mesh(new THREE.BoxGeometry(0.18, 0.04, 0.08), glowMat);
    visorMesh.position.set(0, 0.02, -0.14);
    group.add(visorMesh);

    // Distinct Crests based on helmet type
    switch (type) {
      case 'spiked_mask': {
        for (let i = -2; i <= 2; i++) {
          const spike = new THREE.Mesh(new THREE.ConeGeometry(0.03, 0.12, 6), trimMat);
          spike.position.set(i * 0.06, 0.14, -0.06);
          spike.rotation.x = -0.3;
          group.add(spike);
        }
        break;
      }
      case 'horned': {
        const lHorn = new THREE.Mesh(new THREE.CylinderGeometry(0.02, 0.06, 0.28, 6), trimMat);
        lHorn.position.set(-0.2, 0.12, 0);
        lHorn.rotation.set(-0.3, 0, 0.7);
        const rHorn = new THREE.Mesh(new THREE.CylinderGeometry(0.02, 0.06, 0.28, 6), trimMat);
        rHorn.position.set(0.2, 0.12, 0);
        rHorn.rotation.set(-0.3, 0, -0.7);
        group.add(lHorn, rHorn);
        break;
      }
      case 'coronet':
      case 'gothic_spires': {
        const crown = new THREE.Mesh(new THREE.CylinderGeometry(0.18, 0.16, 0.12, 8, 1, true), trimMat);
        crown.position.y = 0.12;
        group.add(crown);
        break;
      }
      case 'sun_mask': {
        const disc = new THREE.Mesh(new THREE.RingGeometry(0.05, 0.22, 16), trimMat);
        disc.position.set(0, 0.08, -0.1);
        group.add(disc);
        break;
      }
      case 'winged_casque':
      case 'thunder_wings': {
        const lWing = new THREE.Mesh(new THREE.BoxGeometry(0.03, 0.35, 0.14), trimMat);
        lWing.position.set(-0.22, 0.15, -0.05);
        lWing.rotation.z = 0.3;
        const rWing = new THREE.Mesh(new THREE.BoxGeometry(0.03, 0.35, 0.14), trimMat);
        rWing.position.set(0.22, 0.15, -0.05);
        rWing.rotation.z = -0.3;
        group.add(lWing, rWing);
        break;
      }
      case 'eternal_crown':
      case 'corona_halo': {
        const halo = new THREE.Mesh(new THREE.TorusGeometry(0.24, 0.025, 8, 24), glowMat);
        halo.position.set(0, 0.15, -0.05);
        halo.rotation.x = Math.PI * 0.45;
        group.add(halo);
        break;
      }
      default: {
        // Ridge Crest (Iron Warden)
        const crest = new THREE.Mesh(new THREE.BoxGeometry(0.04, 0.1, 0.28), trimMat);
        crest.position.set(0, 0.16, -0.02);
        group.add(crest);
        break;
      }
    }

    return group;
  }

  // --- WEAPON MESH GENERATOR ---
  createWeaponMesh(weaponData) {
    const group = new THREE.Group();
    group.name = `weapon_${weaponData.id}`;

    const visual = weaponData.visual || {};
    const bladeColor = visual.bladeColor || 0xcccccc;
    const hiltColor = visual.hiltColor || 0x332211;
    const guardColor = visual.crossguardColor || 0x888888;
    const glowColor = visual.glowColor || 0x000000;
    const bladeLength = visual.bladeLength || 2.0;
    const bladeWidth = visual.bladeWidth || 0.18;

    const bladeMat = new THREE.MeshStandardMaterial({
      color: bladeColor,
      metalness: 0.95,
      roughness: 0.25
    });

    const guardMat = new THREE.MeshStandardMaterial({
      color: guardColor,
      metalness: 0.9,
      roughness: 0.3
    });

    const hiltMat = new THREE.MeshStandardMaterial({
      color: hiltColor,
      metalness: 0.3,
      roughness: 0.7
    });

    // Grip / Handle
    const grip = new THREE.Mesh(new THREE.CylinderGeometry(0.03, 0.035, 0.45, 8), hiltMat);
    grip.position.y = -0.2;
    grip.castShadow = true;
    group.add(grip);

    // Pommel
    const pommel = new THREE.Mesh(new THREE.SphereGeometry(0.05, 8, 8), guardMat);
    pommel.position.y = -0.45;
    group.add(pommel);

    // Crossguard
    const guard = new THREE.Mesh(new THREE.BoxGeometry(bladeWidth * 2.8, 0.06, 0.08), guardMat);
    guard.position.y = 0.03;
    group.add(guard);

    // Specialized Blade Shapes
    if (weaponData.id === 'infinity_blade') {
      // The Legendary Infinity Blade: Tri-Pronged notched silhouette with glowing energy socket
      const coreBlade = new THREE.Mesh(new THREE.BoxGeometry(bladeWidth * 0.7, bladeLength, 0.03), bladeMat);
      coreBlade.position.y = bladeLength * 0.5 + 0.03;
      coreBlade.castShadow = true;
      group.add(coreBlade);

      // Left notched wing
      const lWing = new THREE.Mesh(new THREE.BoxGeometry(bladeWidth * 0.45, bladeLength * 0.65, 0.03), bladeMat);
      lWing.position.set(-bladeWidth * 0.55, bladeLength * 0.4, 0);
      lWing.rotation.z = -0.05;
      group.add(lWing);

      // Right notched wing
      const rWing = new THREE.Mesh(new THREE.BoxGeometry(bladeWidth * 0.45, bladeLength * 0.65, 0.03), bladeMat);
      rWing.position.set(bladeWidth * 0.55, bladeLength * 0.4, 0);
      rWing.rotation.z = 0.05;
      group.add(rWing);

      // Glowing power core in center socket
      const coreSocket = new THREE.Mesh(
        new THREE.RingGeometry(0.02, 0.07, 16),
        new THREE.MeshBasicMaterial({ color: 0x55ccff, side: THREE.DoubleSide })
      );
      coreSocket.position.set(0, 0.35, 0.02);
      group.add(coreSocket);

    } else if (visual.axeHead) {
      // Executioner's Greataxe
      const handle = new THREE.Mesh(new THREE.CylinderGeometry(0.035, 0.04, bladeLength, 8), hiltMat);
      handle.position.y = bladeLength * 0.4;
      group.add(handle);

      const axeL = new THREE.Mesh(new THREE.BoxGeometry(bladeWidth, 0.55, 0.05), bladeMat);
      axeL.position.set(-bladeWidth * 0.5, bladeLength * 0.75, 0);
      const axeR = new THREE.Mesh(new THREE.BoxGeometry(bladeWidth, 0.55, 0.05), bladeMat);
      axeR.position.set(bladeWidth * 0.5, bladeLength * 0.75, 0);
      group.add(axeL, axeR);

    } else if (visual.bluntSlab || visual.heavyCleaver) {
      // Colossus Slab / Cleaver
      const slab = new THREE.Mesh(new THREE.BoxGeometry(bladeWidth, bladeLength, 0.12), bladeMat);
      slab.position.y = bladeLength * 0.5 + 0.03;
      slab.castShadow = true;
      group.add(slab);

    } else {
      // Standard / Curved / Rapier Swords
      const bladeGeo = new THREE.BoxGeometry(bladeWidth, bladeLength, 0.03);
      const blade = new THREE.Mesh(bladeGeo, bladeMat);
      blade.position.y = bladeLength * 0.5 + 0.03;
      blade.castShadow = true;
      group.add(blade);

      // Tip
      const tipGeo = new THREE.ConeGeometry(bladeWidth * 0.5, 0.25, 4);
      const tip = new THREE.Mesh(tipGeo, bladeMat);
      tip.position.y = bladeLength + 0.15;
      tip.rotation.y = Math.PI * 0.25;
      group.add(tip);
    }

    // Glowing Runic fuller / Edge
    if (visual.glowIntensity > 0) {
      const runeLight = new THREE.Mesh(
        new THREE.BoxGeometry(0.025, bladeLength * 0.75, 0.04),
        new THREE.MeshBasicMaterial({ color: glowColor })
      );
      runeLight.position.y = bladeLength * 0.5;
      group.add(runeLight);
    }

    return group;
  }

  // --- SHIELD MESH GENERATOR ---
  createShieldMesh(shieldData) {
    const group = new THREE.Group();
    group.name = `shield_${shieldData.id}`;

    const visual = shieldData.visual || {};
    const faceColor = visual.faceColor || 0x334455;
    const rimColor = visual.rimColor || 0x8899aa;
    const bossColor = visual.bossColor || 0xaaaaaa;
    const glowColor = visual.glowColor || 0x000000;

    const faceMat = new THREE.MeshStandardMaterial({
      color: faceColor,
      roughness: 0.5,
      metalness: 0.7,
      side: THREE.DoubleSide
    });

    const rimMat = new THREE.MeshStandardMaterial({
      color: rimColor,
      roughness: 0.3,
      metalness: 0.95
    });

    const bossMat = new THREE.MeshStandardMaterial({
      color: bossColor,
      roughness: 0.25,
      metalness: 0.95
    });

    if (visual.shape === 'round') {
      const r = visual.radius || 0.55;
      const face = new THREE.Mesh(new THREE.CylinderGeometry(r, r, 0.05, 16), faceMat);
      face.rotation.x = Math.PI * 0.5;
      face.castShadow = true;
      group.add(face);

      const boss = new THREE.Mesh(new THREE.SphereGeometry(0.12, 12, 12), bossMat);
      boss.position.z = 0.05;
      group.add(boss);

      const rim = new THREE.Mesh(new THREE.TorusGeometry(r, 0.03, 8, 24), rimMat);
      rim.position.z = 0.02;
      group.add(rim);

    } else if (visual.shape === 'kite' || visual.shape === 'heater' || visual.shape === 'ornate_heater') {
      // Kite / Heater Shield
      const w = visual.width || 0.85;
      const h = visual.height || 1.35;
      const plate = new THREE.Mesh(new THREE.BoxGeometry(w, h, 0.06), faceMat);
      plate.castShadow = true;
      group.add(plate);

      // Rim border
      const rimTop = new THREE.Mesh(new THREE.BoxGeometry(w + 0.06, 0.06, 0.08), rimMat);
      rimTop.position.y = h * 0.5;
      const rimSideL = new THREE.Mesh(new THREE.BoxGeometry(0.06, h, 0.08), rimMat);
      rimSideL.position.x = -w * 0.5;
      const rimSideR = new THREE.Mesh(new THREE.BoxGeometry(0.06, h, 0.08), rimMat);
      rimSideR.position.x = w * 0.5;
      group.add(rimTop, rimSideL, rimSideR);

      // Center Crest Boss
      const boss = new THREE.Mesh(new THREE.OctahedronGeometry(0.12), bossMat);
      boss.position.z = 0.05;
      group.add(boss);

    } else {
      // Tower Shield
      const w = visual.width || 0.95;
      const h = visual.height || 1.55;
      const tower = new THREE.Mesh(new THREE.CylinderGeometry(w * 0.6, w * 0.6, h, 12, 1, false, -Math.PI * 0.35, Math.PI * 0.7), faceMat);
      tower.rotation.y = Math.PI * 0.5;
      tower.castShadow = true;
      group.add(tower);
    }

    if (glowColor && visual.glowIntensity > 0) {
      const glowOrb = new THREE.Mesh(
        new THREE.SphereGeometry(0.08, 8, 8),
        new THREE.MeshBasicMaterial({ color: glowColor })
      );
      glowOrb.position.z = 0.07;
      group.add(glowOrb);
    }

    return group;
  }

  // --- TREASURE CHEST MESH GENERATOR ---
  createTreasureChest() {
    const group = new THREE.Group();
    group.name = 'treasure_chest';

    const woodMat = new THREE.MeshStandardMaterial({
      color: 0x3d2716,
      roughness: 0.7,
      metalness: 0.2
    });

    const ironMat = new THREE.MeshStandardMaterial({
      color: 0x8a929a,
      roughness: 0.35,
      metalness: 0.9
    });

    const goldMat = new THREE.MeshStandardMaterial({
      color: 0xffd700,
      roughness: 0.2,
      metalness: 0.95
    });

    // Base Box
    const base = new THREE.Mesh(new THREE.BoxGeometry(1.2, 0.55, 0.8), woodMat);
    base.position.y = 0.275;
    base.castShadow = true;
    group.add(base);

    // Iron Corner Straps
    const strapL = new THREE.Mesh(new THREE.BoxGeometry(0.08, 0.57, 0.82), ironMat);
    strapL.position.set(-0.5, 0.275, 0);
    const strapR = new THREE.Mesh(new THREE.BoxGeometry(0.08, 0.57, 0.82), ironMat);
    strapR.position.set(0.5, 0.275, 0);
    group.add(strapL, strapR);

    // Pivoting Lid Group
    const lidGroup = new THREE.Group();
    lidGroup.position.set(0, 0.55, -0.4); // Hinge at back top edge
    group.add(lidGroup);

    const lid = new THREE.Mesh(new THREE.CylinderGeometry(0.4, 0.4, 1.2, 12, 1, false, 0, Math.PI), woodMat);
    lid.rotation.z = Math.PI * 0.5;
    lid.position.set(0, 0, 0.4);
    lid.castShadow = true;
    lidGroup.add(lid);

    // Lock Hasp
    const lock = new THREE.Mesh(new THREE.BoxGeometry(0.14, 0.18, 0.06), goldMat);
    lock.position.set(0, 0, 0.82);
    lidGroup.add(lock);

    // Interior Gold Pile (revealed when opened)
    const goldPile = new THREE.Mesh(new THREE.BoxGeometry(1.05, 0.3, 0.65), goldMat);
    goldPile.position.set(0, 0.35, 0);
    group.add(goldPile);

    group.lidGroup = lidGroup;
    return group;
  }

  // --- WAYPOINT NAVIGATION RING ---
  createWaypointMarker() {
    const group = new THREE.Group();
    group.name = 'waypoint_marker';

    const ringMat = new THREE.MeshBasicMaterial({
      color: 0x55ccff,
      side: THREE.DoubleSide,
      transparent: true,
      opacity: 0.85
    });

    const innerRingMat = new THREE.MeshBasicMaterial({
      color: 0xffd700,
      side: THREE.DoubleSide,
      transparent: true,
      opacity: 0.95
    });

    const outerRing = new THREE.Mesh(new THREE.RingGeometry(0.55, 0.68, 32), ringMat);
    outerRing.rotation.x = Math.PI * 0.5;
    group.add(outerRing);

    const innerRing = new THREE.Mesh(new THREE.RingGeometry(0.2, 0.28, 24), innerRingMat);
    innerRing.rotation.x = Math.PI * 0.5;
    group.add(innerRing);

    // Floating pulsing diamond
    const diamond = new THREE.Mesh(
      new THREE.OctahedronGeometry(0.22),
      new THREE.MeshBasicMaterial({ color: 0x55ccff, wireframe: false })
    );
    diamond.position.y = 0.55;
    group.add(diamond);

    group.diamond = diamond;
    group.outerRing = outerRing;
    group.innerRing = innerRing;
    return group;
  }

  // --- 3D ENVIRONMENT SCENERY BUILDER ---
  createEnvironmentScene(envConfig) {
    const group = new THREE.Group();
    group.name = `env_${envConfig.theme}`;

    const groundColor = envConfig.groundColor || 0x222222;
    const wallColor = envConfig.wallColor || 0x444444;

    const groundMat = new THREE.MeshStandardMaterial({
      color: groundColor,
      roughness: 0.85,
      metalness: 0.2,
      map: this.textures.stoneTile
    });

    const wallMat = new THREE.MeshStandardMaterial({
      color: wallColor,
      roughness: 0.75,
      metalness: 0.3,
      map: this.textures.stoneTile
    });

    // Grand Arena Floor
    const floorGeo = new THREE.CircleGeometry(38, 32);
    const floor = new THREE.Mesh(floorGeo, groundMat);
    floor.rotation.x = -Math.PI * 0.5;
    floor.receiveShadow = true;
    group.add(floor);

    // Surrounding Architecture based on theme
    const radius = 22;
    const numColumns = 14;

    for (let i = 0; i < numColumns; i++) {
      const angle = (i / numColumns) * Math.PI * 2;
      const x = Math.cos(angle) * radius;
      const z = Math.sin(angle) * radius;

      const columnGroup = new THREE.Group();
      columnGroup.position.set(x, 0, z);

      if (envConfig.theme === 'cathedral' || envConfig.theme === 'solar_citadel') {
        // Soaring Fluted Pillars
        const pillar = new THREE.Mesh(new THREE.CylinderGeometry(0.8, 0.9, 14, 12), wallMat);
        pillar.position.y = 7;
        pillar.castShadow = true;
        columnGroup.add(pillar);

        const cap = new THREE.Mesh(new THREE.BoxGeometry(2.4, 0.8, 2.4), wallMat);
        cap.position.y = 14.4;
        columnGroup.add(cap);

      } else if (envConfig.theme === 'fortress') {
        // Heavy Fortress Bastions with braziers
        const bastion = new THREE.Mesh(new THREE.BoxGeometry(2.8, 10, 2.8), wallMat);
        bastion.position.y = 5;
        bastion.castShadow = true;
        columnGroup.add(bastion);

        // Burning Brazier on top
        const brazier = new THREE.Mesh(
          new THREE.CylinderGeometry(0.6, 0.4, 0.5, 8),
          new THREE.MeshStandardMaterial({ color: 0x111111, metalness: 0.9 })
        );
        brazier.position.y = 10.3;
        const fire = new THREE.Mesh(
          new THREE.SphereGeometry(0.35, 8, 8),
          new THREE.MeshBasicMaterial({ color: 0xff5500 })
        );
        fire.position.y = 10.7;
        columnGroup.add(brazier, fire);

      } else if (envConfig.theme === 'forest') {
        // Ancient Gnarled Trees
        const trunk = new THREE.Mesh(new THREE.CylinderGeometry(0.6, 1.2, 11, 8), wallMat);
        trunk.position.y = 5.5;
        trunk.rotation.z = (Math.random() - 0.5) * 0.2;
        columnGroup.add(trunk);

        const canopy = new THREE.Mesh(
          new THREE.DodecahedronGeometry(2.5),
          new THREE.MeshStandardMaterial({ color: 0x1a331c, roughness: 0.9 })
        );
        canopy.position.y = 11.5;
        columnGroup.add(canopy);

      } else if (envConfig.theme === 'void_sanctuary' || envConfig.theme === 'celestial_throne') {
        // Monolithic floating runic crystals
        const crystal = new THREE.Mesh(
          new THREE.OctahedronGeometry(1.6),
          new THREE.MeshStandardMaterial({
            color: envConfig.theme === 'void_sanctuary' ? 0x8a2be2 : 0x00d4ff,
            metalness: 0.9,
            roughness: 0.1
          })
        );
        crystal.position.y = 6 + Math.sin(i) * 2;
        crystal.rotation.y = i * 0.5;
        columnGroup.add(crystal);

      } else {
        // Ruined stone ramparts and broken pillars
        const height = 4 + (i % 3) * 3;
        const ruinedCol = new THREE.Mesh(new THREE.CylinderGeometry(0.9, 1.1, height, 10), wallMat);
        ruinedCol.position.y = height * 0.5;
        ruinedCol.castShadow = true;
        columnGroup.add(ruinedCol);
      }

      group.add(columnGroup);
    }

    return group;
  }
}
