// High-Performance 3D Particle & Combat Visual Effects
import * as THREE from 'three';

export class ParticleSystem {
  constructor(scene) {
    this.scene = scene;
    this.particles = [];
  }

  // --- SPARKS (PARRY, CLASH, CRITICAL) ---
  createSparkBurst(pos, count = 25, color = 0xffe680) {
    const geo = new THREE.BufferGeometry();
    const positions = new Float32Array(count * 3);
    const velocities = [];

    for (let i = 0; i < count; i++) {
      positions[i * 3] = pos.x;
      positions[i * 3 + 1] = pos.y;
      positions[i * 3 + 2] = pos.z;

      const angle = Math.random() * Math.PI * 2;
      const speed = 3.5 + Math.random() * 5.5;
      velocities.push(new THREE.Vector3(
        Math.cos(angle) * speed * (Math.random() - 0.5) * 2,
        2.0 + Math.random() * speed,
        Math.sin(angle) * speed * (Math.random() - 0.5) * 2
      ));
    }

    geo.setAttribute('position', new THREE.BufferAttribute(positions, 3));

    const mat = new THREE.PointsMaterial({
      color: color,
      size: 0.12,
      transparent: true,
      opacity: 1.0,
      blending: THREE.AdditiveBlending
    });

    const pSystem = new THREE.Points(geo, mat);
    this.scene.add(pSystem);

    this.particles.push({
      mesh: pSystem,
      geo,
      velocities,
      positions,
      life: 0.55,
      maxLife: 0.55,
      type: 'sparks'
    });
  }

  // --- IMPACT FLASH & DUST ---
  createHitFlash(pos, scale = 1.0, color = 0xffffff) {
    const flashGeo = new THREE.SphereGeometry(0.35 * scale, 8, 8);
    const flashMat = new THREE.MeshBasicMaterial({
      color: color,
      transparent: true,
      opacity: 0.9,
      blending: THREE.AdditiveBlending
    });
    const flash = new THREE.Mesh(flashGeo, flashMat);
    flash.position.copy(pos);
    this.scene.add(flash);

    this.particles.push({
      mesh: flash,
      life: 0.12,
      maxLife: 0.12,
      type: 'flash'
    });
  }

  // --- MAGIC ABILITY VFX ---
  createMagicEffect(abilityId, targetPos) {
    switch (abilityId) {
      case 'inferno': {
        this.createSparkBurst(targetPos, 50, 0xff4400);
        this.createHitFlash(targetPos, 2.5, 0xff6600);
        break;
      }
      case 'frostbind': {
        this.createSparkBurst(targetPos, 40, 0x00ccff);
        this.createHitFlash(targetPos, 2.0, 0x99eeff);
        break;
      }
      case 'stormcall': {
        this.createSparkBurst(targetPos, 60, 0xffee22);
        this.createHitFlash(targetPos, 3.0, 0x44ccff);
        break;
      }
      case 'aegis': {
        const ringGeo = new THREE.TorusGeometry(1.2, 0.08, 8, 24);
        const ringMat = new THREE.MeshBasicMaterial({
          color: 0xffd700,
          transparent: true,
          opacity: 0.85
        });
        const ring = new THREE.Mesh(ringGeo, ringMat);
        ring.position.copy(targetPos);
        ring.rotation.x = Math.PI * 0.5;
        this.scene.add(ring);
        this.particles.push({
          mesh: ring,
          life: 1.5,
          maxLife: 1.5,
          type: 'shield_ring'
        });
        break;
      }
      case 'soul_rend': {
        this.createSparkBurst(targetPos, 50, 0xaa00ff);
        this.createHitFlash(targetPos, 2.5, 0xcc44ff);
        break;
      }
    }
  }

  // --- CHEST GOLD FOUNTAIN ---
  createGoldShower(pos, count = 30) {
    const geo = new THREE.BufferGeometry();
    const positions = new Float32Array(count * 3);
    const velocities = [];

    for (let i = 0; i < count; i++) {
      positions[i * 3] = pos.x;
      positions[i * 3 + 1] = pos.y + 0.3;
      positions[i * 3 + 2] = pos.z;

      const angle = Math.random() * Math.PI * 2;
      const speed = 2.0 + Math.random() * 3.0;
      velocities.push(new THREE.Vector3(
        Math.cos(angle) * speed,
        4.0 + Math.random() * 4.0,
        Math.sin(angle) * speed
      ));
    }

    geo.setAttribute('position', new THREE.BufferAttribute(positions, 3));
    const mat = new THREE.PointsMaterial({
      color: 0xffd700,
      size: 0.16,
      transparent: true,
      opacity: 1.0
    });

    const pSystem = new THREE.Points(geo, mat);
    this.scene.add(pSystem);

    this.particles.push({
      mesh: pSystem,
      geo,
      velocities,
      positions,
      life: 1.2,
      maxLife: 1.2,
      type: 'gold'
    });
  }

  // --- UPDATE LOOP ---
  update(delta) {
    for (let i = this.particles.length - 1; i >= 0; i--) {
      const p = this.particles[i];
      p.life -= delta;

      if (p.life <= 0) {
        this.scene.remove(p.mesh);
        if (p.geo) p.geo.dispose();
        if (p.mesh.material) p.mesh.material.dispose();
        this.particles.splice(i, 1);
        continue;
      }

      const progress = p.life / p.maxLife;

      if (p.type === 'sparks' || p.type === 'gold') {
        const posAttr = p.geo.attributes.position;
        const arr = posAttr.array;
        for (let j = 0; j < p.velocities.length; j++) {
          const v = p.velocities[j];
          v.y -= (p.type === 'gold' ? 14.0 : 18.0) * delta; // Gravity

          arr[j * 3] += v.x * delta;
          arr[j * 3 + 1] += v.y * delta;
          arr[j * 3 + 2] += v.z * delta;

          // Floor bounce
          if (arr[j * 3 + 1] < 0) {
            arr[j * 3 + 1] = 0;
            v.y = -v.y * 0.4;
          }
        }
        posAttr.needsUpdate = true;
        p.mesh.material.opacity = progress;

      } else if (p.type === 'flash') {
        p.mesh.scale.multiplyScalar(1.0 + delta * 8.0);
        p.mesh.material.opacity = progress;

      } else if (p.type === 'shield_ring') {
        p.mesh.rotation.z += delta * 2.0;
        p.mesh.material.opacity = progress;
      }
    }
  }

  clear() {
    for (const p of this.particles) {
      this.scene.remove(p.mesh);
      if (p.geo) p.geo.dispose();
      if (p.mesh.material) p.mesh.material.dispose();
    }
    this.particles = [];
  }
}
