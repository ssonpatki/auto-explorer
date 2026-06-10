/* renderer.js — Canvas-based vehicle blueprint drawings */

const Renderer = (() => {

  // Color by system
  const SYS_COLORS = {
    overview:   '#2ddc60',
    engine:     '#ff8c42',
    drivetrain: '#42b8ff',
    electrical: '#ffe042',
    braking:    '#ff4d4d',
    cooling:    '#42ffd8',
    body:       '#c842ff'
  };

  function hexToRgba(hex, alpha) {
    const r = parseInt(hex.slice(1,3),16);
    const g = parseInt(hex.slice(3,5),16);
    const b = parseInt(hex.slice(5,7),16);
    return `rgba(${r},${g},${b},${alpha})`;
  }

  // Draw a sedan silhouette
  function drawSedan(ctx, w, h, system, vehicle) {
    const col = SYS_COLORS[system] || '#2ddc60';
    ctx.clearRect(0, 0, w, h);

    // Background grid (fine)
    ctx.strokeStyle = hexToRgba(col, 0.07);
    ctx.lineWidth = 0.5;
    for (let x = 0; x < w; x += 20) { ctx.beginPath(); ctx.moveTo(x,0); ctx.lineTo(x,h); ctx.stroke(); }
    for (let y = 0; y < h; y += 20) { ctx.beginPath(); ctx.moveTo(0,y); ctx.lineTo(w,y); ctx.stroke(); }

    // Scale to canvas
    const sx = w / 700, sy = h / 280;
    ctx.save();
    ctx.scale(sx, sy);

    // Glow function
    function glow(strength) {
      ctx.shadowColor = col;
      ctx.shadowBlur = strength;
    }

    ctx.strokeStyle = col;
    ctx.fillStyle = 'transparent';
    ctx.lineWidth = 1.5 / sx;
    ctx.lineCap = 'round';
    ctx.lineJoin = 'round';

    // ---- Main body outline ----
    glow(8);
    ctx.beginPath();
    // bottom chassis
    ctx.moveTo(80, 220); ctx.lineTo(620, 220);
    // rear wheel arch
    ctx.arc(540, 220, 50, 0, Math.PI, true);
    ctx.lineTo(490, 220);
    // rear underbody
    ctx.lineTo(430, 220);
    // front wheel arch
    ctx.arc(175, 220, 50, 0, Math.PI, true);
    ctx.lineTo(125, 220);
    ctx.lineTo(80, 220);
    ctx.stroke();

    // Car body side silhouette
    glow(12);
    ctx.beginPath();
    ctx.moveTo(80, 215);   // front bumper bottom
    ctx.lineTo(80, 185);   // front bumper rise
    ctx.lineTo(100, 170);  // hood front
    ctx.lineTo(180, 155);  // hood slope
    ctx.lineTo(220, 120);  // windshield base
    ctx.lineTo(270, 80);   // windshield top
    ctx.lineTo(430, 75);   // roof
    ctx.lineTo(480, 100);  // rear screen top
    ctx.lineTo(510, 140);  // rear screen
    ctx.lineTo(530, 175);  // trunk
    ctx.lineTo(590, 185);  // rear upper
    ctx.lineTo(620, 205);  // rear bumper
    ctx.stroke();

    // Roof detail line
    glow(6);
    ctx.beginPath();
    ctx.moveTo(270, 82); ctx.lineTo(430, 77);
    ctx.stroke();

    // Hood crease
    ctx.beginPath();
    ctx.moveTo(102, 172); ctx.lineTo(218, 122);
    ctx.stroke();

    // Door lines
    ctx.setLineDash([4, 3]);
    ctx.lineWidth = 1 / sx;
    ctx.beginPath();
    // A-pillar to rocker
    ctx.moveTo(222, 122); ctx.lineTo(230, 215);
    // B-pillar
    ctx.moveTo(345, 78); ctx.lineTo(350, 215);
    // Rear door / C-pillar
    ctx.moveTo(475, 103); ctx.lineTo(468, 215);
    ctx.stroke();
    ctx.setLineDash([]);

    // Window frames
    ctx.lineWidth = 1.2 / sx;
    glow(8);
    // Windshield
    ctx.beginPath();
    ctx.moveTo(222, 122); ctx.lineTo(272, 82); ctx.lineTo(344, 78); ctx.lineTo(348, 122); ctx.closePath();
    ctx.stroke();
    // Front door window
    ctx.beginPath();
    ctx.moveTo(230, 100); ctx.lineTo(240, 82); ctx.lineTo(343, 79); ctx.lineTo(348, 100); ctx.closePath();
    ctx.stroke();
    // Rear door window
    ctx.beginPath();
    ctx.moveTo(352, 80); ctx.lineTo(472, 82); ctx.lineTo(466, 105); ctx.lineTo(352, 103); ctx.closePath();
    ctx.stroke();
    // Rear window
    ctx.beginPath();
    ctx.moveTo(476, 103); ctx.lineTo(508, 104); ctx.lineTo(508, 140); ctx.lineTo(468, 130); ctx.closePath();
    ctx.stroke();

    // Wheels
    ctx.lineWidth = 2 / sx;
    glow(14);
    // Front wheel
    ctx.beginPath();
    ctx.arc(175, 220, 48, 0, Math.PI * 2);
    ctx.stroke();
    ctx.beginPath();
    ctx.arc(175, 220, 28, 0, Math.PI * 2); // rim
    ctx.stroke();
    // Rear wheel
    ctx.beginPath();
    ctx.arc(540, 220, 48, 0, Math.PI * 2);
    ctx.stroke();
    ctx.beginPath();
    ctx.arc(540, 220, 28, 0, Math.PI * 2);
    ctx.stroke();

    // Wheel spokes
    ctx.lineWidth = 1 / sx;
    for (let i = 0; i < 5; i++) {
      const angle = (i / 5) * Math.PI * 2;
      [175, 540].forEach(cx => {
        ctx.beginPath();
        ctx.moveTo(cx + Math.cos(angle)*10, 220 + Math.sin(angle)*10);
        ctx.lineTo(cx + Math.cos(angle)*26, 220 + Math.sin(angle)*26);
        ctx.stroke();
      });
    }

    // System-specific overlays
    if (system === 'engine') {
      // Engine block outline
      ctx.strokeStyle = col;
      ctx.lineWidth = 1.5 / sx;
      glow(20);
      ctx.strokeRect(108, 158, 110, 50);
      ctx.strokeRect(115, 148, 96, 15); // valve cover
      // Highlight engine components
      for (let i = 0; i < 4; i++) {
        ctx.beginPath();
        ctx.arc(125 + i*24, 155, 8, 0, Math.PI*2);
        ctx.stroke();
      }
      // Exhaust outline
      ctx.setLineDash([3,2]);
      ctx.beginPath();
      ctx.moveTo(108, 200); ctx.lineTo(600, 205);
      ctx.stroke();
      ctx.setLineDash([]);

    } else if (system === 'drivetrain') {
      // Drivetrain line
      ctx.lineWidth = 2 / sx;
      glow(18);
      ctx.beginPath();
      ctx.moveTo(218, 200); ctx.lineTo(490, 200);
      ctx.stroke();
      // CV joints
      [218, 355, 490].forEach(x => {
        ctx.beginPath();
        ctx.arc(x, 200, 8, 0, Math.PI*2);
        ctx.stroke();
      });
      // Wheel highlights
      ctx.lineWidth = 2.5 / sx;
      ctx.strokeRect(127, 180, 95, 40);
      ctx.strokeRect(493, 180, 96, 40);

    } else if (system === 'electrical') {
      // Battery
      ctx.lineWidth = 1.5 / sx;
      glow(16);
      ctx.strokeRect(112, 160, 50, 32);
      ctx.fillStyle = hexToRgba(col, 0.15);
      ctx.fillRect(112, 160, 50, 32);
      ctx.fillStyle = 'transparent';
      // Wiring harness paths
      ctx.setLineDash([2,2]);
      ctx.lineWidth = 1 / sx;
      ctx.beginPath();
      ctx.moveTo(162, 176); ctx.lineTo(300, 176); ctx.lineTo(400, 176); ctx.lineTo(540, 180);
      ctx.stroke();
      ctx.beginPath();
      ctx.moveTo(300, 176); ctx.lineTo(300, 130); ctx.lineTo(350, 100);
      ctx.stroke();
      ctx.setLineDash([]);
      // Alternator
      ctx.beginPath(); ctx.arc(210, 185, 16, 0, Math.PI*2); ctx.stroke();

    } else if (system === 'braking') {
      // Brake disc highlights at wheels
      ctx.lineWidth = 2 / sx;
      glow(20);
      [175, 540].forEach(cx => {
        ctx.beginPath();
        ctx.arc(cx, 220, 35, 0, Math.PI*2);
        ctx.stroke();
        ctx.beginPath();
        ctx.arc(cx, 220, 20, 0, Math.PI*2);
        ctx.stroke();
      });
      // Brake lines
      ctx.setLineDash([3,2]);
      ctx.lineWidth = 1 / sx;
      ctx.beginPath();
      ctx.moveTo(175, 190); ctx.lineTo(350, 190); ctx.lineTo(540, 190);
      ctx.stroke();
      ctx.setLineDash([]);
      // Master cylinder
      ctx.strokeRect(335, 182, 28, 16);

    } else if (system === 'cooling') {
      // Radiator
      ctx.lineWidth = 1.5 / sx;
      glow(16);
      ctx.strokeRect(86, 155, 30, 60);
      for (let i = 0; i < 6; i++) {
        ctx.beginPath();
        ctx.moveTo(86, 160 + i*8); ctx.lineTo(116, 160 + i*8);
        ctx.stroke();
      }
      // Coolant hoses
      ctx.setLineDash([4,3]);
      ctx.lineWidth = 1.5 / sx;
      ctx.beginPath();
      ctx.moveTo(116, 165); ctx.lineTo(200, 160); ctx.lineTo(220, 165);
      ctx.stroke();
      ctx.beginPath();
      ctx.moveTo(116, 195); ctx.lineTo(200, 200); ctx.lineTo(220, 195);
      ctx.stroke();
      ctx.setLineDash([]);
      // Water pump
      ctx.beginPath(); ctx.arc(218, 180, 14, 0, Math.PI*2); ctx.stroke();
      // Oil pan
      ctx.strokeRect(130, 206, 120, 12);

    } else if (system === 'body') {
      // Highlight the full body cage
      ctx.lineWidth = 2.5 / sx;
      ctx.strokeStyle = col;
      glow(20);
      // A-pillar
      ctx.beginPath();
      ctx.moveTo(220, 122); ctx.lineTo(270, 80);
      ctx.stroke();
      // B-pillar
      ctx.lineWidth = 3 / sx;
      ctx.beginPath();
      ctx.moveTo(345, 78); ctx.lineTo(350, 215);
      ctx.stroke();
      // C-pillar
      ctx.beginPath();
      ctx.moveTo(430, 75); ctx.lineTo(480, 100); ctx.lineTo(510, 140);
      ctx.stroke();
      // Roof rail
      ctx.lineWidth = 2 / sx;
      ctx.beginPath();
      ctx.moveTo(270, 80); ctx.lineTo(430, 75);
      ctx.stroke();
      // Rocker panels
      ctx.beginPath();
      ctx.moveTo(225, 215); ctx.lineTo(470, 215);
      ctx.stroke();
    }

    // Title tag (bottom left)
    ctx.shadowBlur = 0;
    ctx.font = `bold ${10/sx}px "Share Tech Mono"`;
    ctx.fillStyle = hexToRgba(col, 0.9);
    ctx.fillText(`ENG-${vehicle.toUpperCase()}-001  REV A`, 88, 258);
    ctx.font = `${8/sx}px "Share Tech Mono"`;
    ctx.fillStyle = hexToRgba(col, 0.5);
    ctx.fillText(system.toUpperCase() + ' SYSTEM VIEW', 88, 270);

    ctx.restore();
  }

  // Draw truck silhouette
  function drawTruck(ctx, w, h, system) {
    const col = SYS_COLORS[system] || '#2ddc60';
    ctx.clearRect(0, 0, w, h);

    ctx.strokeStyle = hexToRgba(col, 0.07);
    ctx.lineWidth = 0.5;
    for (let x = 0; x < w; x += 20) { ctx.beginPath(); ctx.moveTo(x,0); ctx.lineTo(x,h); ctx.stroke(); }
    for (let y = 0; y < h; y += 20) { ctx.beginPath(); ctx.moveTo(0,y); ctx.lineTo(w,y); ctx.stroke(); }

    const sx = w / 700, sy = h / 280;
    ctx.save(); ctx.scale(sx, sy);

    function glow(s) { ctx.shadowColor = col; ctx.shadowBlur = s; }
    ctx.strokeStyle = col;
    ctx.lineWidth = 1.5 / sx;
    ctx.lineCap = 'round'; ctx.lineJoin = 'round';

    glow(12);
    // Cab body
    ctx.beginPath();
    ctx.moveTo(80, 210);
    ctx.lineTo(80, 175); ctx.lineTo(95, 158); ctx.lineTo(155, 142);
    ctx.lineTo(195, 108); ctx.lineTo(250, 88); ctx.lineTo(360, 84);
    ctx.lineTo(395, 95); ctx.lineTo(410, 130); ctx.lineTo(410, 210);
    ctx.closePath();
    ctx.stroke();

    // Bed
    ctx.beginPath();
    ctx.moveTo(410, 140); ctx.lineTo(620, 140);
    ctx.lineTo(620, 210); ctx.lineTo(410, 210);
    ctx.stroke();
    // Bed divider
    ctx.beginPath();
    ctx.moveTo(410, 140); ctx.lineTo(410, 210);
    ctx.stroke();
    // Bed rails
    ctx.setLineDash([3,2]);
    ctx.beginPath();
    ctx.moveTo(415, 145); ctx.lineTo(615, 145);
    ctx.stroke();
    ctx.setLineDash([]);

    // Windows
    glow(8);
    ctx.beginPath();
    ctx.moveTo(200, 110); ctx.lineTo(250, 90); ctx.lineTo(355, 87);
    ctx.lineTo(393, 98); ctx.lineTo(390, 132); ctx.lineTo(200, 135);
    ctx.closePath();
    ctx.stroke();

    // Wheels
    ctx.lineWidth = 2 / sx;
    glow(14);
    [175, 545].forEach(cx => {
      ctx.beginPath(); ctx.arc(cx, 210, 52, 0, Math.PI*2); ctx.stroke();
      ctx.beginPath(); ctx.arc(cx, 210, 32, 0, Math.PI*2); ctx.stroke();
    });

    // Chassis rail
    ctx.lineWidth = 1 / sx;
    glow(6);
    ctx.setLineDash([5,3]);
    ctx.beginPath();
    ctx.moveTo(120, 200); ctx.lineTo(600, 200);
    ctx.stroke();
    ctx.setLineDash([]);

    ctx.restore();
  }

  // Draw SUV / Wrangler silhouette
  function drawSUV(ctx, w, h, system) {
    const col = SYS_COLORS[system] || '#2ddc60';
    ctx.clearRect(0, 0, w, h);

    ctx.strokeStyle = hexToRgba(col, 0.07); ctx.lineWidth = 0.5;
    for (let x = 0; x < w; x += 20) { ctx.beginPath(); ctx.moveTo(x,0); ctx.lineTo(x,h); ctx.stroke(); }
    for (let y = 0; y < h; y += 20) { ctx.beginPath(); ctx.moveTo(0,y); ctx.lineTo(w,y); ctx.stroke(); }

    const sx = w / 700, sy = h / 280;
    ctx.save(); ctx.scale(sx, sy);

    function glow(s) { ctx.shadowColor = col; ctx.shadowBlur = s; }
    ctx.strokeStyle = col;
    ctx.lineWidth = 1.8 / sx; ctx.lineCap = 'round'; ctx.lineJoin = 'round';

    glow(12);
    // Boxy SUV body
    ctx.beginPath();
    ctx.moveTo(90, 215);
    ctx.lineTo(90, 175); ctx.lineTo(100, 162); ctx.lineTo(120, 148);
    ctx.lineTo(130, 90); ctx.lineTo(570, 90); ctx.lineTo(580, 148);
    ctx.lineTo(600, 162); ctx.lineTo(610, 175); ctx.lineTo(610, 215);
    ctx.stroke();

    // Roof rack lines
    ctx.setLineDash([6,3]);
    ctx.lineWidth = 1 / sx;
    ctx.beginPath();
    ctx.moveTo(132, 92); ctx.lineTo(568, 92);
    ctx.stroke();
    ctx.setLineDash([]);

    // Windshield (steep)
    ctx.lineWidth = 1.8 / sx; glow(10);
    ctx.beginPath();
    ctx.moveTo(130, 148); ctx.lineTo(175, 95); ctx.lineTo(350, 92);
    ctx.lineTo(350, 148); ctx.closePath();
    ctx.stroke();
    // Rear window
    ctx.beginPath();
    ctx.moveTo(350, 92); ctx.lineTo(568, 95); ctx.lineTo(568, 148);
    ctx.lineTo(350, 148); ctx.closePath();
    ctx.stroke();
    // B-pillar
    ctx.lineWidth = 2 / sx;
    ctx.beginPath();
    ctx.moveTo(350, 92); ctx.lineTo(350, 215); ctx.stroke();

    // Door lines
    ctx.lineWidth = 1 / sx; ctx.setLineDash([4,3]);
    ctx.beginPath();
    ctx.moveTo(225, 148); ctx.lineTo(225, 215);
    ctx.stroke();
    ctx.setLineDash([]);

    // Wheels (big off-road)
    ctx.lineWidth = 2.5 / sx; glow(16);
    [185, 515].forEach(cx => {
      ctx.beginPath(); ctx.arc(cx, 215, 58, 0, Math.PI*2); ctx.stroke();
      ctx.beginPath(); ctx.arc(cx, 215, 36, 0, Math.PI*2); ctx.stroke();
    });

    ctx.restore();
  }

  // Draw sports car silhouette
  function drawSport(ctx, w, h, system) {
    const col = SYS_COLORS[system] || '#2ddc60';
    ctx.clearRect(0, 0, w, h);

    ctx.strokeStyle = hexToRgba(col, 0.07); ctx.lineWidth = 0.5;
    for (let x = 0; x < w; x += 20) { ctx.beginPath(); ctx.moveTo(x,0); ctx.lineTo(x,h); ctx.stroke(); }
    for (let y = 0; y < h; y += 20) { ctx.beginPath(); ctx.moveTo(0,y); ctx.lineTo(w,y); ctx.stroke(); }

    const sx = w / 700, sy = h / 280;
    ctx.save(); ctx.scale(sx, sy);

    function glow(s) { ctx.shadowColor = col; ctx.shadowBlur = s; }
    ctx.strokeStyle = col;
    ctx.lineWidth = 1.5 / sx; ctx.lineCap = 'round'; ctx.lineJoin = 'round';

    glow(14);
    // Low sports car silhouette
    ctx.beginPath();
    ctx.moveTo(60, 215);
    ctx.lineTo(60, 195); ctx.lineTo(80, 180); ctx.lineTo(120, 168);
    ctx.lineTo(160, 155); ctx.lineTo(200, 128);
    ctx.lineTo(260, 100); ctx.lineTo(350, 88);
    ctx.lineTo(440, 88); ctx.lineTo(500, 102);
    ctx.lineTo(540, 125); ctx.lineTo(565, 155);
    ctx.lineTo(600, 172); ctx.lineTo(630, 185); ctx.lineTo(640, 200); ctx.lineTo(640, 215);
    ctx.stroke();

    // Bottom line
    ctx.beginPath();
    ctx.moveTo(60, 215); ctx.lineTo(640, 215); ctx.stroke();

    // Windshield
    glow(10);
    ctx.lineWidth = 1.2 / sx;
    ctx.beginPath();
    ctx.moveTo(260, 102); ctx.lineTo(305, 90); ctx.lineTo(430, 90);
    ctx.lineTo(430, 128); ctx.lineTo(260, 128); ctx.closePath();
    ctx.stroke();

    // Roof contour
    ctx.beginPath();
    ctx.moveTo(310, 90); ctx.lineTo(430, 90); ctx.stroke();

    // Rear deck / engine cover
    ctx.setLineDash([3,2]);
    ctx.beginPath();
    ctx.moveTo(430, 110); ctx.lineTo(560, 128); ctx.stroke();
    ctx.setLineDash([]);

    // Wheels (wide)
    ctx.lineWidth = 2.5 / sx; glow(18);
    [165, 545].forEach(cx => {
      ctx.beginPath(); ctx.arc(cx, 215, 52, 0, Math.PI*2); ctx.stroke();
      ctx.beginPath(); ctx.arc(cx, 215, 30, 0, Math.PI*2); ctx.stroke();
    });

    // Rear diffuser
    ctx.lineWidth = 1.5 / sx;
    ctx.beginPath();
    ctx.moveTo(595, 195); ctx.lineTo(635, 195); ctx.lineTo(640, 215);
    ctx.stroke();

    // Mid-engine callout
    if (system === 'engine') {
      glow(20);
      ctx.lineWidth = 2 / sx;
      ctx.strokeRect(390, 158, 130, 52);
      for (let i = 0; i < 8; i++) {
        ctx.beginPath();
        ctx.arc(402 + i*15, 184, 7, 0, Math.PI*2);
        ctx.stroke();
      }
    }

    ctx.restore();
  }

  // Public API
  function render(canvasEl, vehicleKey, system) {
    const w = canvasEl.offsetWidth || 700;
    const h = canvasEl.offsetHeight || 360;
    canvasEl.width = w;
    canvasEl.height = h;
    const ctx = canvasEl.getContext('2d');

    ctx.fillStyle = '#0d2115';
    ctx.fillRect(0, 0, w, h);

    switch(vehicleKey) {
      case 'truck': drawTruck(ctx, w, h, system); break;
      case 'suv':   drawSUV(ctx, w, h, system); break;
      case 'sport': drawSport(ctx, w, h, system); break;
      default:      drawSedan(ctx, w, h, system, vehicleKey);
    }
  }

  return { render };
})();
