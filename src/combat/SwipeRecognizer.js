// Directional Mouse Swipe & Gesture Recognizer with Visual Blade Trail
export class SwipeRecognizer {
  constructor(canvasOverlay, onSwipeCallback) {
    this.canvas = canvasOverlay;
    this.ctx = canvasOverlay ? canvasOverlay.getContext('2d') : null;
    this.onSwipe = onSwipeCallback;

    this.isTracking = false;
    this.points = [];
    this.startX = 0;
    this.startY = 0;
    this.startTime = 0;
    this.minSwipeDistance = 35; // pixels
    this.maxSwipeDuration = 600; // ms

    this.trailPoints = [];
    this.enabled = true;

    this.initListeners();
    this.startRenderLoop();
  }

  initListeners() {
    window.addEventListener('mousedown', (e) => this.handlePointerDown(e.clientX, e.clientY));
    window.addEventListener('mousemove', (e) => this.handlePointerMove(e.clientX, e.clientY));
    window.addEventListener('mouseup', (e) => this.handlePointerUp(e.clientX, e.clientY));

    // Touch support for hybrid PCs
    window.addEventListener('touchstart', (e) => {
      if (e.touches.length > 0) {
        this.handlePointerDown(e.touches[0].clientX, e.touches[0].clientY);
      }
    }, { passive: true });

    window.addEventListener('touchmove', (e) => {
      if (e.touches.length > 0) {
        this.handlePointerMove(e.touches[0].clientX, e.touches[0].clientY);
      }
    }, { passive: true });

    window.addEventListener('touchend', (e) => {
      this.handlePointerUp();
    }, { passive: true });

    window.addEventListener('resize', () => this.resizeCanvas());
    this.resizeCanvas();
  }

  resizeCanvas() {
    if (!this.canvas) return;
    this.canvas.width = window.innerWidth;
    this.canvas.height = window.innerHeight;
  }

  handlePointerDown(x, y) {
    if (!this.enabled) return;
    // Don't intercept clicks on UI buttons or interactive panels
    const target = document.elementFromPoint(x, y);
    if (target && target.closest('button, .ib-button, .interactive-ui, .ui-panel, .nav-btn, input, select, #ui-root *')) {
      return;
    }

    this.isTracking = true;
    this.startX = x;
    this.startY = y;
    this.startTime = performance.now();
    this.points = [{ x, y, time: this.startTime }];
    this.trailPoints = [{ x, y, life: 1.0 }];
  }

  handlePointerMove(x, y) {
    if (!this.isTracking) return;
    const now = performance.now();
    this.points.push({ x, y, time: now });
    this.trailPoints.push({ x, y, life: 1.0 });

    // Live swipe check if distance is sufficient
    const dx = x - this.startX;
    const dy = y - this.startY;
    const distSq = dx * dx + dy * dy;

    if (distSq >= this.minSwipeDistance * this.minSwipeDistance) {
      this.evaluateSwipe(x, y, now);
      // Reset start to current point to allow fluid continuous chaining
      this.startX = x;
      this.startY = y;
      this.startTime = now;
      this.points = [{ x, y, time: now }];
    }
  }

  handlePointerUp(x, y) {
    if (!this.isTracking) return;
    this.isTracking = false;
    this.points = [];
  }

  evaluateSwipe(endX, endY, endTime) {
    const dx = endX - this.startX;
    const dy = endY - this.startY;
    const dist = Math.sqrt(dx * dx + dy * dy);
    const duration = endTime - this.startTime;

    if (dist < this.minSwipeDistance || duration > this.maxSwipeDuration) {
      return;
    }

    const angle = Math.atan2(dy, dx); // radians from -PI to +PI
    const absDx = Math.abs(dx);
    const absDy = Math.abs(dy);

    let direction = null;

    if (absDx > absDy * 0.8) {
      // Horizontal Dominant
      direction = dx > 0 ? 'left_to_right' : 'right_to_left';
    } else {
      // Vertical Dominant
      direction = dy > 0 ? 'high_to_low' : 'low_to_high';
    }

    const speed = dist / (duration || 1); // px per ms

    if (this.onSwipe && direction) {
      this.onSwipe({
        direction,
        startX: this.startX,
        startY: this.startY,
        endX,
        endY,
        distance: dist,
        speed,
        angle
      });
    }
  }

  startRenderLoop() {
    const render = () => {
      this.renderTrail();
      requestAnimationFrame(render);
    };
    requestAnimationFrame(render);
  }

  renderTrail() {
    if (!this.ctx || !this.canvas) return;
    this.ctx.clearRect(0, 0, this.canvas.width, this.canvas.height);

    for (let i = this.trailPoints.length - 1; i >= 0; i--) {
      this.trailPoints[i].life -= 0.055;
      if (this.trailPoints[i].life <= 0) {
        this.trailPoints.splice(i, 1);
      }
    }

    if (this.trailPoints.length < 2) return;

    this.ctx.save();
    for (let i = 1; i < this.trailPoints.length; i++) {
      const p1 = this.trailPoints[i - 1];
      const p2 = this.trailPoints[i];
      const alpha = p2.life;

      this.ctx.beginPath();
      this.ctx.moveTo(p1.x, p1.y);
      this.ctx.lineTo(p2.x, p2.y);
      this.ctx.strokeStyle = `rgba(180, 235, 255, ${alpha * 0.9})`;
      this.ctx.lineWidth = Math.max(1, p2.life * 10);
      this.ctx.lineCap = 'round';
      this.ctx.stroke();

      // Core bright inner line
      this.ctx.beginPath();
      this.ctx.moveTo(p1.x, p1.y);
      this.ctx.lineTo(p2.x, p2.y);
      this.ctx.strokeStyle = `rgba(255, 255, 255, ${alpha})`;
      this.ctx.lineWidth = Math.max(1, p2.life * 4);
      this.ctx.stroke();
    }
    this.ctx.restore();
  }
}
