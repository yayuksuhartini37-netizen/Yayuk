import * as THREE from 'three';
import { Gender, SimActivityId } from '../../types/mpi';

export interface SceneRefs {
  root: THREE.Group;
  guideGroup?: THREE.Group;
  waterDrops?: THREE.Mesh[];
  waterActive?: boolean;
  waterColor?: number;
  flowArrowGroup?: THREE.Group;
  shroudParts?: {
    ties: THREE.Group[];
    sheets: THREE.Mesh[];
    femaleGarments: THREE.Group;
    veiledBody: THREE.Group;
    cottonPads: THREE.Group;
    fragranceParticles: THREE.Group;
    foldedWrap: THREE.Group;
    leftKnots: THREE.Group;
  };
  prayerParts?: {
    imamGroup: THREE.Group;
    imamLeftArm: THREE.Mesh;
    imamRightArm: THREE.Mesh;
    targetImamX: number;
    takbirRaised: boolean;
  };
  burialParts?: {
    shroudedBody: THREE.Group;
    planksGroup: THREE.Group;
    soilMound: THREE.Mesh;
    knotsGroup: THREE.Group;
  };
}

export function createCarpetTexture(maxAniso: number): THREE.CanvasTexture {
  const c = document.createElement('canvas');
  c.width = 512;
  c.height = 512;
  const ctx = c.getContext('2d');
  if (ctx) {
    ctx.fillStyle = '#065F46';
    ctx.fillRect(0, 0, 512, 512);

    ctx.strokeStyle = '#D97706';
    ctx.lineWidth = 4;
    for (let y = 32; y < 512; y += 128) {
      ctx.beginPath();
      ctx.moveTo(0, y);
      ctx.lineTo(512, y);
      ctx.stroke();

      ctx.strokeStyle = 'rgba(255,255,255,0.22)';
      ctx.lineWidth = 2;
      for (let x = 32; x < 512; x += 64) {
        ctx.strokeRect(x - 22, y + 14, 44, 96);
        ctx.beginPath();
        ctx.arc(x, y + 32, 12, Math.PI, 0);
        ctx.stroke();
      }
      ctx.strokeStyle = '#D97706';
      ctx.lineWidth = 4;
    }
  }
  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.wrapS = THREE.RepeatWrapping;
  tex.wrapT = THREE.RepeatWrapping;
  tex.repeat.set(3, 3);
  tex.anisotropy = maxAniso;
  return tex;
}

export function createMarbleTileTexture(maxAniso: number): THREE.CanvasTexture {
  const c = document.createElement('canvas');
  c.width = 512;
  c.height = 512;
  const ctx = c.getContext('2d');
  if (ctx) {
    ctx.fillStyle = '#F1F5F9';
    ctx.fillRect(0, 0, 512, 512);
    ctx.strokeStyle = '#CBD5E1';
    ctx.lineWidth = 3;
    const step = 128;
    for (let i = 0; i <= 512; i += step) {
      ctx.beginPath();
      ctx.moveTo(i, 0);
      ctx.lineTo(i, 512);
      ctx.stroke();
      ctx.beginPath();
      ctx.moveTo(0, i);
      ctx.lineTo(512, i);
      ctx.stroke();
    }
  }
  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.wrapS = THREE.RepeatWrapping;
  tex.wrapT = THREE.RepeatWrapping;
  tex.repeat.set(4, 4);
  tex.anisotropy = maxAniso;
  return tex;
}

export function createKerandaClothTexture(maxAniso: number): THREE.CanvasTexture {
  const c = document.createElement('canvas');
  c.width = 512;
  c.height = 256;
  const ctx = c.getContext('2d');
  if (ctx) {
    ctx.fillStyle = '#047857';
    ctx.fillRect(0, 0, 512, 256);
    ctx.strokeStyle = '#F59E0B';
    ctx.lineWidth = 8;
    ctx.strokeRect(18, 18, 476, 220);
    ctx.strokeStyle = '#FDE68A';
    ctx.lineWidth = 2;
    ctx.strokeRect(30, 30, 452, 196);
    ctx.fillStyle = '#FDE68A';
    ctx.font = 'bold 34px serif';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText('إِنَّا لِلّٰهِ وَإِنَّا إِلَيْهِ رَاجِعُونَ', 256, 128);
  }
  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.anisotropy = maxAniso;
  return tex;
}

function addContactShadow(parent: THREE.Group, width: number, depth: number, y = 0.015) {
  const shadow = new THREE.Mesh(
    new THREE.PlaneGeometry(width, depth),
    new THREE.MeshBasicMaterial({
      color: 0x0f172a,
      transparent: true,
      opacity: 0.18,
      depthWrite: false,
    })
  );
  shadow.rotation.x = -Math.PI / 2;
  shadow.position.y = y;
  parent.add(shadow);
}

/**
 * Composite 3-12 part Cartoon-Educational 3D Guide Character (Guru / Pemandu 3D)
 */
export function buildGuideCharacter(accentHex = 0x047857): THREE.Group {
  const group = new THREE.Group();

  const robeMat = new THREE.MeshStandardMaterial({ color: accentHex, roughness: 0.72, metalness: 0.05 });
  const trimMat = new THREE.MeshStandardMaterial({ color: 0xd97706, roughness: 0.3, metalness: 0.75 });
  const skinMat = new THREE.MeshStandardMaterial({ color: 0xf1c27d, roughness: 0.65, metalness: 0.02 });
  const capMat = new THREE.MeshStandardMaterial({ color: 0x0f172a, roughness: 0.75, metalness: 0.05 });
  const eyeMat = new THREE.MeshBasicMaterial({ color: 0x0f172a });

  // 1. Base pedestal / shoes
  const base = new THREE.Mesh(new THREE.CylinderGeometry(0.42, 0.46, 0.08, 20), trimMat);
  base.position.y = 0.04;
  base.castShadow = true;
  group.add(base);

  // 2. Robe skirt / lower body
  const skirt = new THREE.Mesh(new THREE.CylinderGeometry(0.28, 0.4, 0.85, 18), robeMat);
  skirt.position.y = 0.5;
  skirt.castShadow = true;
  group.add(skirt);

  // 3. Upper torso & gold sash
  const torso = new THREE.Mesh(new THREE.CylinderGeometry(0.25, 0.28, 0.48, 18), robeMat);
  torso.position.y = 1.12;
  torso.castShadow = true;
  group.add(torso);

  const sash = new THREE.Mesh(new THREE.CylinderGeometry(0.285, 0.285, 0.08, 18), trimMat);
  sash.position.y = 0.92;
  group.add(sash);

  // 4. Arms (left & right)
  [-0.31, 0.31].forEach((x, idx) => {
    const arm = new THREE.Mesh(new THREE.CapsuleGeometry(0.08, 0.34, 6, 10), robeMat);
    arm.position.set(x, 1.06, 0.06);
    arm.rotation.z = idx === 0 ? 0.24 : -0.24;
    arm.rotation.x = -0.35;
    arm.castShadow = true;
    group.add(arm);
  });

  // 5. Head
  const head = new THREE.Mesh(new THREE.SphereGeometry(0.24, 20, 16), skinMat);
  head.position.y = 1.58;
  head.castShadow = true;
  group.add(head);

  // 6. Kopiah / Peci
  const peci = new THREE.Mesh(new THREE.CylinderGeometry(0.21, 0.225, 0.16, 20), capMat);
  peci.position.y = 1.77;
  peci.castShadow = true;
  group.add(peci);

  // 7. Eyes (friendly stylized)
  [-0.08, 0.08].forEach((x) => {
    const eye = new THREE.Mesh(new THREE.SphereGeometry(0.024, 10, 10), eyeMat);
    eye.position.set(x, 1.6, 0.21);
    group.add(eye);
  });

  // 8. Small open book held in hand
  const book = new THREE.Mesh(
    new THREE.BoxGeometry(0.26, 0.04, 0.2),
    new THREE.MeshStandardMaterial({ color: 0xffffff, roughness: 0.5 })
  );
  book.position.set(0, 1.02, 0.3);
  book.rotation.x = 0.35;
  group.add(book);

  addContactShadow(group, 1.0, 1.0);
  return group;
}

/**
 * Intro Courtyard 3D Scene (Architectural Pavilion + Lantern + 3D Guide)
 */
export function buildIntroCourtyard(maxAniso: number): SceneRefs {
  const root = new THREE.Group();

  const floorTex = createMarbleTileTexture(maxAniso);
  const floor = new THREE.Mesh(
    new THREE.CylinderGeometry(6.5, 6.8, 0.22, 36),
    new THREE.MeshStandardMaterial({ map: floorTex, roughness: 0.45, metalness: 0.08 })
  );
  floor.position.y = -0.11;
  floor.receiveShadow = true;
  root.add(floor);

  const emeraldMat = new THREE.MeshStandardMaterial({ color: 0x047857, roughness: 0.55, metalness: 0.1 });
  const goldMat = new THREE.MeshStandardMaterial({ color: 0xd97706, roughness: 0.25, metalness: 0.85 });
  const stoneMat = new THREE.MeshStandardMaterial({ color: 0xf8fafc, roughness: 0.65, metalness: 0.05 });

  // Four Pavilion Pillars + Arches
  const pillarPositions: [number, number][] = [
    [-3.2, -2.2],
    [3.2, -2.2],
    [-3.2, 2.2],
    [3.2, 2.2],
  ];
  pillarPositions.forEach(([x, z]) => {
    const base = new THREE.Mesh(new THREE.BoxGeometry(0.56, 0.26, 0.56), goldMat);
    base.position.set(x, 0.13, z);
    base.castShadow = true;
    root.add(base);

    const col = new THREE.Mesh(new THREE.CylinderGeometry(0.18, 0.2, 3.4, 16), stoneMat);
    col.position.set(x, 1.95, z);
    col.castShadow = true;
    root.add(col);
  });

  // Back Mihrab Archway
  const mihrabFrame = new THREE.Mesh(new THREE.BoxGeometry(2.8, 3.6, 0.35), stoneMat);
  mihrabFrame.position.set(0, 1.8, -3.2);
  mihrabFrame.receiveShadow = true;
  root.add(mihrabFrame);

  const mihrabInlay = new THREE.Mesh(new THREE.BoxGeometry(1.7, 2.7, 0.4), emeraldMat);
  mihrabInlay.position.set(0, 1.38, -3.16);
  root.add(mihrabInlay);

  const domeTop = new THREE.Mesh(new THREE.SphereGeometry(0.85, 24, 16, 0, Math.PI * 2, 0, Math.PI / 2), goldMat);
  domeTop.position.set(0, 3.6, -3.2);
  root.add(domeTop);

  // Center Decorative Study Pedestal + Glowing Rehal / Book Stand
  const pedestal = new THREE.Mesh(new THREE.CylinderGeometry(0.6, 0.72, 0.9, 20), stoneMat);
  pedestal.position.set(-0.6, 0.45, 0.2);
  pedestal.castShadow = true;
  root.add(pedestal);

  const bookBase = new THREE.Mesh(new THREE.BoxGeometry(0.75, 0.08, 0.52), emeraldMat);
  bookBase.position.set(-0.6, 0.94, 0.2);
  bookBase.rotation.x = 0.25;
  root.add(bookBase);

  const pages = new THREE.Mesh(
    new THREE.BoxGeometry(0.68, 0.05, 0.45),
    new THREE.MeshStandardMaterial({ color: 0xfffbeb, roughness: 0.7 })
  );
  pages.position.set(-0.6, 0.99, 0.21);
  pages.rotation.x = 0.25;
  root.add(pages);

  // Guide Character standing politely beside pedestal
  const guideGroup = buildGuideCharacter(0x047857);
  guideGroup.position.set(1.25, 0, 0.35);
  guideGroup.rotation.y = -0.35;
  root.add(guideGroup);

  return { root, guideGroup };
}

/**
 * Aktivitas 1: Mengenal Perlengkapan 3D
 */
export function buildSuppliesStage(maxAniso: number, gender: Gender): SceneRefs {
  const root = new THREE.Group();
  const floorTex = createMarbleTileTexture(maxAniso);

  const floor = new THREE.Mesh(
    new THREE.CylinderGeometry(6, 6.2, 0.2, 36),
    new THREE.MeshStandardMaterial({ map: floorTex, roughness: 0.45 })
  );
  floor.position.y = -0.1;
  floor.receiveShadow = true;
  root.add(floor);

  const woodMat = new THREE.MeshStandardMaterial({ color: 0x92400e, roughness: 0.65, metalness: 0.08 });
  const brassMat = new THREE.MeshStandardMaterial({ color: 0xd97706, roughness: 0.25, metalness: 0.88 });
  const leafMat = new THREE.MeshStandardMaterial({ color: 0x15803d, roughness: 0.6 });
  const whiteClothMat = new THREE.MeshStandardMaterial({ color: 0xffffff, roughness: 0.85 });
  const ceramicMat = new THREE.MeshStandardMaterial({ color: 0xe0f2fe, roughness: 0.28, metalness: 0.05 });

  // Preparation Table (Composite 5 parts)
  const tableTop = new THREE.Mesh(new THREE.BoxGeometry(5.2, 0.16, 2.5), woodMat);
  tableTop.position.set(0, 0.92, 0);
  tableTop.castShadow = true;
  tableTop.receiveShadow = true;
  root.add(tableTop);

  [
    [-2.3, -1.0],
    [2.3, -1.0],
    [-2.3, 1.0],
    [2.3, 1.0],
  ].forEach(([lx, lz]) => {
    const leg = new THREE.Mesh(new THREE.BoxGeometry(0.14, 0.92, 0.14), woodMat);
    leg.position.set(lx, 0.46, lz);
    leg.castShadow = true;
    root.add(leg);
  });

  // 1. Copper / Brass Water Pitcher (Kendi - LatheGeometry)
  const kendiPoints = [
    new THREE.Vector2(0, 0),
    new THREE.Vector2(0.24, 0),
    new THREE.Vector2(0.32, 0.22),
    new THREE.Vector2(0.16, 0.46),
    new THREE.Vector2(0.18, 0.64),
    new THREE.Vector2(0.22, 0.72),
    new THREE.Vector2(0.18, 0.72),
  ];
  const kendiGroup = new THREE.Group();
  const kendiBody = new THREE.Mesh(new THREE.LatheGeometry(kendiPoints, 24), brassMat);
  kendiBody.castShadow = true;
  kendiGroup.add(kendiBody);

  const spout = new THREE.Mesh(new THREE.CylinderGeometry(0.03, 0.06, 0.36, 12), brassMat);
  spout.position.set(0.25, 0.44, 0);
  spout.rotation.z = -0.65;
  kendiGroup.add(spout);

  const handle = new THREE.Mesh(new THREE.TorusGeometry(0.16, 0.028, 10, 20, Math.PI), brassMat);
  handle.position.set(-0.22, 0.42, 0);
  handle.rotation.z = Math.PI / 2;
  kendiGroup.add(handle);

  kendiGroup.position.set(-1.75, 1.0, 0.15);
  root.add(kendiGroup);

  // 2. Ceramic Bowl with Sidr Leaves (Daun Bidara)
  const sidrBowl = new THREE.Mesh(new THREE.CylinderGeometry(0.36, 0.2, 0.16, 20), ceramicMat);
  sidrBowl.position.set(-0.85, 1.08, -0.35);
  sidrBowl.castShadow = true;
  root.add(sidrBowl);

  for (let i = 0; i < 6; i++) {
    const leaf = new THREE.Mesh(new THREE.SphereGeometry(0.1, 10, 8), leafMat);
    leaf.scale.set(1.3, 0.25, 0.7);
    const angle = (i / 6) * Math.PI * 2;
    leaf.position.set(-0.85 + Math.cos(angle) * 0.14, 1.15, -0.35 + Math.sin(angle) * 0.14);
    leaf.rotation.y = angle;
    root.add(leaf);
  }

  // 3. Bowl of Camphor Crystals (Kapur Barus) + Soap Bar
  const camphorBowl = new THREE.Mesh(new THREE.CylinderGeometry(0.25, 0.16, 0.12, 18), ceramicMat);
  camphorBowl.position.set(-0.85, 1.06, 0.55);
  root.add(camphorBowl);

  for (let i = 0; i < 4; i++) {
    const crystal = new THREE.Mesh(
      new THREE.DodecahedronGeometry(0.06, 0),
      new THREE.MeshStandardMaterial({ color: 0xffffff, roughness: 0.2, metalness: 0.1 })
    );
    crystal.position.set(-0.88 + (i % 2) * 0.08, 1.12, 0.52 + Math.floor(i / 2) * 0.08);
    root.add(crystal);
  }

  // 4. Stacked White Kafan Cloth Layers (3 for Laki, 5 for Perempuan)
  const layerCount = gender === 'laki' ? 3 : 5;
  for (let i = 0; i < layerCount; i++) {
    const sheet = new THREE.Mesh(new THREE.BoxGeometry(1.45, 0.05, 0.95), whiteClothMat);
    sheet.position.set(0.65, 1.025 + i * 0.055, -0.1);
    sheet.castShadow = true;
    root.add(sheet);
  }

  // 5. 7 Ties beside the Kafan stack + Attar bottle
  for (let i = 0; i < 7; i++) {
    const tie = new THREE.Mesh(new THREE.BoxGeometry(0.45, 0.02, 0.07), whiteClothMat);
    tie.position.set(1.85, 1.01, -0.58 + i * 0.17);
    root.add(tie);
  }

  const bottle = new THREE.Mesh(
    new THREE.CylinderGeometry(0.08, 0.09, 0.22, 16),
    new THREE.MeshStandardMaterial({ color: 0xf59e0b, roughness: 0.15, metalness: 0.4 })
  );
  bottle.position.set(1.85, 1.11, 0.72);
  root.add(bottle);

  const guideGroup = buildGuideCharacter(0x0284c7);
  guideGroup.position.set(-3.4, 0, 1.2);
  guideGroup.rotation.y = 0.65;
  root.add(guideGroup);

  return { root, guideGroup };
}

/**
 * Aktivitas 2: Simulasi 3D Memandikan Jenazah (Santun & Tertutup Kain Basahan)
 */
export function buildBathingStage(maxAniso: number, gender: Gender): SceneRefs {
  const root = new THREE.Group();
  const floorTex = createMarbleTileTexture(maxAniso);

  const floor = new THREE.Mesh(
    new THREE.PlaneGeometry(14, 12),
    new THREE.MeshStandardMaterial({ map: floorTex, roughness: 0.4 })
  );
  floor.rotation.x = -Math.PI / 2;
  floor.receiveShadow = true;
  root.add(floor);

  // Privacy Screen / Tabir Curtain Posts around Dipan
  const curtainMat = new THREE.MeshStandardMaterial({ color: 0xe0f2fe, roughness: 0.82 });
  const frameMat = new THREE.MeshStandardMaterial({ color: 0x0f766e, roughness: 0.45, metalness: 0.3 });

  const backScreen = new THREE.Mesh(new THREE.BoxGeometry(6.8, 2.8, 0.1), curtainMat);
  backScreen.position.set(0, 1.4, -2.3);
  backScreen.receiveShadow = true;
  root.add(backScreen);

  [-3.4, 3.4].forEach((x) => {
    const post = new THREE.Mesh(new THREE.CylinderGeometry(0.06, 0.06, 2.9, 12), frameMat);
    post.position.set(x, 1.45, -2.3);
    root.add(post);
  });

  // Tilted Bathing Bier (Dipan) - sloped slightly toward feet (+X) for drainage
  const dipanGroup = new THREE.Group();
  const steelMat = new THREE.MeshStandardMaterial({ color: 0x94a3b8, roughness: 0.3, metalness: 0.75 });
  const bedSurface = new THREE.Mesh(new THREE.BoxGeometry(4.2, 0.14, 1.55), steelMat);
  bedSurface.position.set(0, 0.85, 0);
  bedSurface.rotation.z = -0.04; // Slight slope so head (-X) is slightly elevated
  bedSurface.castShadow = true;
  bedSurface.receiveShadow = true;
  dipanGroup.add(bedSurface);

  [
    [-1.85, -0.62],
    [1.85, -0.62],
    [-1.85, 0.62],
    [1.85, 0.62],
  ].forEach(([lx, lz]) => {
    const leg = new THREE.Mesh(new THREE.CylinderGeometry(0.06, 0.06, 0.85, 12), steelMat);
    leg.position.set(lx, 0.425, lz);
    leg.castShadow = true;
    dipanGroup.add(leg);
  });

  // Veiled Respectful Figure always covered by modest cloth (kain basahan)
  const pillow = new THREE.Mesh(
    new THREE.BoxGeometry(0.55, 0.16, 0.7),
    new THREE.MeshStandardMaterial({ color: 0xf8fafc, roughness: 0.8 })
  );
  pillow.position.set(-1.55, 0.99, 0);
  dipanGroup.add(pillow);

  const head = new THREE.Mesh(
    new THREE.SphereGeometry(0.24, 18, 16),
    new THREE.MeshStandardMaterial({ color: 0xf1f5f9, roughness: 0.8 })
  );
  head.position.set(-1.45, 1.15, 0);
  head.castShadow = true;
  dipanGroup.add(head);

  // Modesty cloth (Kain Basahan) covering torso & limbs respectfully
  const clothColor = gender === 'laki' ? 0x0f766e : 0x0369a1;
  const modestyCloth = new THREE.Mesh(
    new THREE.BoxGeometry(2.65, 0.36, 0.95),
    new THREE.MeshStandardMaterial({ color: clothColor, roughness: 0.88 })
  );
  modestyCloth.position.set(0.22, 1.04, 0);
  modestyCloth.rotation.z = -0.04;
  modestyCloth.castShadow = true;
  dipanGroup.add(modestyCloth);

  root.add(dipanGroup);

  // Directional Flow Arrow above dipan (shown on Step 6 Right->Left)
  const flowArrowGroup = new THREE.Group();
  const arrowShaft = new THREE.Mesh(
    new THREE.CylinderGeometry(0.04, 0.04, 2.8, 12),
    new THREE.MeshBasicMaterial({ color: 0x0284c7 })
  );
  arrowShaft.rotation.z = Math.PI / 2;
  flowArrowGroup.add(arrowShaft);
  const arrowHead = new THREE.Mesh(
    new THREE.ConeGeometry(0.14, 0.32, 12),
    new THREE.MeshBasicMaterial({ color: 0x0284c7 })
  );
  arrowHead.rotation.z = -Math.PI / 2;
  arrowHead.position.x = 1.45;
  flowArrowGroup.add(arrowHead);
  flowArrowGroup.position.set(0, 1.9, 0);
  flowArrowGroup.visible = false;
  root.add(flowArrowGroup);

  // Pre-allocated Water Droplet Pool
  const waterDrops: THREE.Mesh[] = [];
  const dropGeo = new THREE.SphereGeometry(0.055, 8, 8);
  for (let i = 0; i < 16; i++) {
    const dropMat = new THREE.MeshStandardMaterial({
      color: 0x38bdf8,
      roughness: 0.15,
      metalness: 0.1,
      transparent: true,
      opacity: 0.85,
    });
    const drop = new THREE.Mesh(dropGeo, dropMat);
    drop.position.set(-1.3 + (i % 8) * 0.38, 1.4 + (i % 3) * 0.35, ((i % 3) - 1) * 0.28);
    drop.visible = false;
    root.add(drop);
    waterDrops.push(drop);
  }

  // Bucket + Kendi beside Dipan
  const bucket = new THREE.Mesh(
    new THREE.CylinderGeometry(0.32, 0.25, 0.48, 18),
    new THREE.MeshStandardMaterial({ color: 0x0284c7, roughness: 0.45 })
  );
  bucket.position.set(-2.55, 0.24, 1.15);
  bucket.castShadow = true;
  root.add(bucket);

  return {
    root,
    waterDrops,
    waterActive: false,
    waterColor: 0x38bdf8,
    flowArrowGroup,
  };
}

/**
 * Aktivitas 3: Simulasi 3D Mengafani Jenazah
 */
export function buildShroudingStage(maxAniso: number, gender: Gender): SceneRefs {
  const root = new THREE.Group();
  const floorTex = createMarbleTileTexture(maxAniso);

  const floor = new THREE.Mesh(
    new THREE.PlaneGeometry(14, 12),
    new THREE.MeshStandardMaterial({ map: floorTex, roughness: 0.45 })
  );
  floor.rotation.x = -Math.PI / 2;
  floor.receiveShadow = true;
  root.add(floor);

  const woodMat = new THREE.MeshStandardMaterial({ color: 0x78350f, roughness: 0.7 });
  const whiteMat = new THREE.MeshStandardMaterial({ color: 0xffffff, roughness: 0.85 });
  const softWhiteMat = new THREE.MeshStandardMaterial({ color: 0xf1f5f9, roughness: 0.88 });
  const tieMat = new THREE.MeshStandardMaterial({ color: 0xe2e8f0, roughness: 0.75 });
  const knotMat = new THREE.MeshStandardMaterial({ color: 0x047857, roughness: 0.45 });

  // Preparation Platform
  const platform = new THREE.Mesh(new THREE.BoxGeometry(4.8, 0.45, 2.4), woodMat);
  platform.position.set(0, 0.225, 0);
  platform.castShadow = true;
  platform.receiveShadow = true;
  root.add(platform);

  // 7 Ties (Tali Pengikat)
  const ties: THREE.Group[] = [];
  for (let i = 0; i < 7; i++) {
    const tGroup = new THREE.Group();
    const xPos = -1.75 + i * 0.58;
    const strap = new THREE.Mesh(new THREE.BoxGeometry(0.08, 0.02, 2.15), tieMat);
    strap.position.set(xPos, 0.465, 0);
    tGroup.add(strap);
    root.add(tGroup);
    ties.push(tGroup);
  }

  // Shroud Layers (3 sheets for Laki, 2 outer sheets + female garments for Perempuan)
  const sheets: THREE.Mesh[] = [];
  const sheetCount = gender === 'laki' ? 3 : 2;
  for (let i = 0; i < sheetCount; i++) {
    const sheet = new THREE.Mesh(
      new THREE.BoxGeometry(3.9 - i * 0.1, 0.03, 1.85 - i * 0.1),
      i % 2 === 0 ? whiteMat : softWhiteMat
    );
    sheet.position.set(0, 0.495 + i * 0.036, 0);
    sheet.receiveShadow = true;
    root.add(sheet);
    sheets.push(sheet);
  }

  // Female Specific Garments (Izar, Khamish, Khimar)
  const femaleGarments = new THREE.Group();
  const izar = new THREE.Mesh(new THREE.BoxGeometry(1.5, 0.03, 1.2), softWhiteMat);
  izar.position.set(0.35, 0.57, 0);
  femaleGarments.add(izar);

  const khamish = new THREE.Mesh(new THREE.BoxGeometry(1.75, 0.03, 1.15), whiteMat);
  khamish.position.set(-0.35, 0.59, 0);
  femaleGarments.add(khamish);

  const khimar = new THREE.Mesh(new THREE.BoxGeometry(0.75, 0.04, 0.9), softWhiteMat);
  khimar.position.set(-1.35, 0.61, 0);
  femaleGarments.add(khimar);
  femaleGarments.visible = false;
  root.add(femaleGarments);

  // Veiled Resting Form (before folding)
  const veiledBody = new THREE.Group();
  const bodyCore = new THREE.Mesh(
    new THREE.CapsuleGeometry(0.32, 2.3, 8, 16),
    new THREE.MeshStandardMaterial({ color: 0xe2e8f0, roughness: 0.85 })
  );
  bodyCore.rotation.z = Math.PI / 2;
  bodyCore.scale.set(0.65, 1, 1.15);
  bodyCore.position.set(0.1, 0.74, 0);
  bodyCore.castShadow = true;
  veiledBody.add(bodyCore);

  const headSphere = new THREE.Mesh(
    new THREE.SphereGeometry(0.24, 16, 14),
    new THREE.MeshStandardMaterial({ color: 0xf8fafc, roughness: 0.82 })
  );
  headSphere.position.set(-1.35, 0.78, 0);
  headSphere.castShadow = true;
  veiledBody.add(headSphere);
  veiledBody.visible = false;
  root.add(veiledBody);

  // Fragrance / Camphor Specks
  const fragranceParticles = new THREE.Group();
  const speckMat = new THREE.MeshBasicMaterial({ color: 0xd97706 });
  for (let i = 0; i < 14; i++) {
    const speck = new THREE.Mesh(new THREE.SphereGeometry(0.03, 6, 6), speckMat);
    speck.position.set(-1.4 + i * 0.22, 0.63, ((i % 3) - 1) * 0.45);
    fragranceParticles.add(speck);
  }
  fragranceParticles.visible = false;
  root.add(fragranceParticles);

  // Cotton Pads
  const cottonPads = new THREE.Group();
  const cottonMat = new THREE.MeshStandardMaterial({ color: 0xffffff, roughness: 0.95 });
  [
    [-1.35, 0.95, 0],
    [-0.5, 0.96, 0.22],
    [-0.5, 0.96, -0.22],
    [0.5, 0.95, 0.2],
    [0.5, 0.95, -0.2],
  ].forEach(([cx, cy, cz]) => {
    const pad = new THREE.Mesh(new THREE.SphereGeometry(0.065, 10, 8), cottonMat);
    pad.position.set(cx, cy, cz);
    cottonPads.add(pad);
  });
  cottonPads.visible = false;
  root.add(cottonPads);

  // Folded White Shroud Cocoon (Step 5 & 6)
  const foldedWrap = new THREE.Group();
  const wrapCylinder = new THREE.Mesh(
    new THREE.CapsuleGeometry(0.36, 2.85, 10, 20),
    whiteMat
  );
  wrapCylinder.rotation.z = Math.PI / 2;
  wrapCylinder.scale.set(0.75, 1, 1.05);
  wrapCylinder.position.set(0, 0.76, 0);
  wrapCylinder.castShadow = true;
  foldedWrap.add(wrapCylinder);
  foldedWrap.visible = false;
  root.add(foldedWrap);

  // 7 Ties + Left-Side Knots (Step 6) - Left side of Jenazah (Head at -X, facing up +Y -> Left is +Z!)
  const leftKnots = new THREE.Group();
  for (let i = 0; i < 7; i++) {
    const xPos = -1.55 + i * 0.52;
    const ring = new THREE.Mesh(new THREE.TorusGeometry(0.34, 0.024, 8, 22), knotMat);
    ring.rotation.y = Math.PI / 2;
    ring.scale.set(1.05, 0.76, 1);
    ring.position.set(xPos, 0.76, 0);
    leftKnots.add(ring);

    // Knot explicitly placed on the LEFT side (+Z)
    const knot = new THREE.Mesh(new THREE.SphereGeometry(0.065, 10, 10), knotMat);
    knot.position.set(xPos, 0.78, 0.38);
    leftKnots.add(knot);
  }
  leftKnots.visible = false;
  root.add(leftKnots);

  return {
    root,
    shroudParts: {
      ties,
      sheets,
      femaleGarments,
      veiledBody,
      cottonPads,
      fragranceParticles,
      foldedWrap,
      leftKnots,
    },
  };
}

/**
 * Aktivitas 4: Simulasi 3D Ruang Shalat Jenazah (Keranda + Imam Dinamis + 3 Shaf)
 */
export function buildPrayerHallStage(maxAniso: number, gender: Gender): SceneRefs {
  const root = new THREE.Group();

  const carpetTex = createCarpetTexture(maxAniso);
  const floor = new THREE.Mesh(
    new THREE.PlaneGeometry(16, 14),
    new THREE.MeshStandardMaterial({ map: carpetTex, roughness: 0.88 })
  );
  floor.rotation.x = -Math.PI / 2;
  floor.receiveShadow = true;
  root.add(floor);

  const wallMat = new THREE.MeshStandardMaterial({ color: 0xf8fafc, roughness: 0.7 });
  const emeraldMat = new THREE.MeshStandardMaterial({ color: 0x047857, roughness: 0.65 });
  const goldMat = new THREE.MeshStandardMaterial({ color: 0xd97706, roughness: 0.3, metalness: 0.8 });

  // Kiblat Mihrab Wall (-Z)
  const qiblaWall = new THREE.Mesh(new THREE.BoxGeometry(14, 4.2, 0.3), wallMat);
  qiblaWall.position.set(0, 2.1, -5.2);
  qiblaWall.receiveShadow = true;
  root.add(qiblaWall);

  const mihrabArch = new THREE.Mesh(new THREE.BoxGeometry(2.6, 3.2, 0.38), emeraldMat);
  mihrabArch.position.set(0, 1.6, -5.12);
  root.add(mihrabArch);

  const mihrabTrim = new THREE.Mesh(new THREE.BoxGeometry(2.8, 0.14, 0.44), goldMat);
  mihrabTrim.position.set(0, 3.22, -5.12);
  root.add(mihrabTrim);

  // Keranda / Bier oriented North (-X = Head) to South (+X = Feet)
  const kerandaGroup = new THREE.Group();
  const legMat = new THREE.MeshStandardMaterial({ color: 0x94a3b8, metalness: 0.8, roughness: 0.25 });
  const kerandaTex = createKerandaClothTexture(maxAniso);

  [
    [-1.4, -0.45],
    [1.4, -0.45],
    [-1.4, 0.45],
    [1.4, 0.45],
  ].forEach(([lx, lz]) => {
    const leg = new THREE.Mesh(new THREE.CylinderGeometry(0.04, 0.04, 0.55, 10), legMat);
    leg.position.set(lx, 0.275, lz);
    kerandaGroup.add(leg);
  });

  const bierBody = new THREE.Mesh(
    new THREE.BoxGeometry(3.2, 0.68, 1.05),
    new THREE.MeshStandardMaterial({ map: kerandaTex, roughness: 0.72 })
  );
  bierBody.position.set(0, 0.88, 0);
  bierBody.castShadow = true;
  kerandaGroup.add(bierBody);

  // Head indicator marker on North (-X) side
  const headMarker = new THREE.Mesh(new THREE.SphereGeometry(0.14, 14, 14), goldMat);
  headMarker.position.set(-1.15, 1.32, 0);
  kerandaGroup.add(headMarker);

  kerandaGroup.position.set(0, 0, -3.2);
  root.add(kerandaGroup);

  // Dynamic Imam Figure (shifts along X: -1.15 for Laki head, 0 for Perempuan middle)
  const imamGroup = new THREE.Group();
  const imamRobe = new THREE.MeshStandardMaterial({ color: 0x047857, roughness: 0.7 });
  const imamBase = new THREE.Mesh(new THREE.CylinderGeometry(0.24, 0.34, 1.05, 16), imamRobe);
  imamBase.position.y = 0.525;
  imamBase.castShadow = true;
  imamGroup.add(imamBase);

  const imamHead = new THREE.Mesh(
    new THREE.SphereGeometry(0.2, 16, 14),
    new THREE.MeshStandardMaterial({ color: 0xf1c27d, roughness: 0.6 })
  );
  imamHead.position.y = 1.25;
  imamGroup.add(imamHead);

  const imamPeci = new THREE.Mesh(
    new THREE.CylinderGeometry(0.18, 0.19, 0.14, 16),
    new THREE.MeshStandardMaterial({ color: 0x0f172a, roughness: 0.8 })
  );
  imamPeci.position.y = 1.42;
  imamGroup.add(imamPeci);

  const imamLeftArm = new THREE.Mesh(new THREE.CapsuleGeometry(0.065, 0.32, 6, 8), imamRobe);
  imamLeftArm.position.set(-0.28, 0.92, -0.08);
  imamGroup.add(imamLeftArm);

  const imamRightArm = new THREE.Mesh(new THREE.CapsuleGeometry(0.065, 0.32, 6, 8), imamRobe);
  imamRightArm.position.set(0.28, 0.92, -0.08);
  imamGroup.add(imamRightArm);

  // Prayer rug under Imam
  const imamRug = new THREE.Mesh(new THREE.BoxGeometry(0.75, 0.02, 1.15), goldMat);
  imamRug.position.y = 0.015;
  imamGroup.add(imamRug);

  const targetImamX = gender === 'laki' ? -1.15 : 0;
  imamGroup.position.set(targetImamX, 0, -1.65);
  root.add(imamGroup);

  // Makmum 3 Rows (Shaf) behind Imam
  const makmumMat = new THREE.MeshStandardMaterial({ color: 0xf8fafc, roughness: 0.78 });
  const makmumCapMat = new THREE.MeshStandardMaterial({ color: 0x334155, roughness: 0.8 });
  const shafZ = [0.1, 1.5, 2.9];
  const shafX = [-2.4, -1.2, 0, 1.2, 2.4];

  shafZ.forEach((z) => {
    shafX.forEach((x) => {
      const mBody = new THREE.Mesh(new THREE.CylinderGeometry(0.2, 0.28, 0.95, 12), makmumMat);
      mBody.position.set(x, 0.475, z);
      mBody.castShadow = true;
      root.add(mBody);

      const mHead = new THREE.Mesh(new THREE.SphereGeometry(0.17, 12, 10), makmumCapMat);
      mHead.position.set(x, 1.1, z);
      root.add(mHead);
    });
  });

  return {
    root,
    prayerParts: {
      imamGroup,
      imamLeftArm,
      imamRightArm,
      targetImamX,
      takbirRaised: true,
    },
  };
}

/**
 * Aktivitas 5: Simulasi 3D Menguburkan Jenazah (Liang Lahat Cutaway)
 */
export function buildBurialStage(): SceneRefs {
  const root = new THREE.Group();

  const grassMat = new THREE.MeshStandardMaterial({ color: 0x15803d, roughness: 0.9 });
  const earthMat = new THREE.MeshStandardMaterial({ color: 0x78350f, roughness: 0.92 });
  const deepEarthMat = new THREE.MeshStandardMaterial({ color: 0x451a03, roughness: 0.95 });
  const whiteMat = new THREE.MeshStandardMaterial({ color: 0xffffff, roughness: 0.85 });
  const plankMat = new THREE.MeshStandardMaterial({ color: 0xb45309, roughness: 0.75 });
  const knotMat = new THREE.MeshStandardMaterial({ color: 0x047857, roughness: 0.5 });

  // Ground Surroundings (Left & Right banks around grave trench)
  const leftBank = new THREE.Mesh(new THREE.BoxGeometry(5.5, 1.4, 6.2), earthMat);
  leftBank.position.set(-3.75, 0.7, 0);
  leftBank.receiveShadow = true;
  root.add(leftBank);

  const rightBank = new THREE.Mesh(new THREE.BoxGeometry(5.5, 1.4, 6.2), earthMat);
  rightBank.position.set(3.75, 0.7, 0);
  rightBank.receiveShadow = true;
  root.add(rightBank);

  const topGrassL = new THREE.Mesh(new THREE.BoxGeometry(5.5, 0.08, 6.2), grassMat);
  topGrassL.position.set(-3.75, 1.44, 0);
  root.add(topGrassL);

  const topGrassR = new THREE.Mesh(new THREE.BoxGeometry(5.5, 0.08, 6.2), grassMat);
  topGrassR.position.set(3.75, 1.44, 0);
  root.add(topGrassR);

  // Trench Base & Liang Lahat Side Niche (-X = Kiblat side)
  const trenchFloor = new THREE.Mesh(new THREE.BoxGeometry(4.2, 0.25, 6.2), deepEarthMat);
  trenchFloor.position.set(0, -0.12, 0);
  trenchFloor.receiveShadow = true;
  root.add(trenchFloor);

  // Shrouded Jenazah inside Liang Lahat
  const shroudedBody = new THREE.Group();
  const wrap = new THREE.Mesh(new THREE.CapsuleGeometry(0.32, 2.6, 10, 18), whiteMat);
  wrap.rotation.x = Math.PI / 2;
  wrap.scale.set(0.85, 1, 0.75);
  wrap.castShadow = true;
  shroudedBody.add(wrap);

  const knotsGroup = new THREE.Group();
  for (let i = 0; i < 5; i++) {
    const tie = new THREE.Mesh(new THREE.TorusGeometry(0.3, 0.02, 8, 18), knotMat);
    tie.position.set(0, 0, -1.1 + i * 0.55);
    knotsGroup.add(tie);
  }
  shroudedBody.add(knotsGroup);

  shroudedBody.position.set(0, 1.75, 0);
  root.add(shroudedBody);

  // Protective Wooden Planks (Papan Penutup Liang Lahat)
  const planksGroup = new THREE.Group();
  for (let i = 0; i < 6; i++) {
    const plank = new THREE.Mesh(new THREE.BoxGeometry(1.55, 0.08, 0.45), plankMat);
    plank.position.set(-0.25, 0.55, -1.25 + i * 0.5);
    plank.rotation.z = 0.52;
    plank.castShadow = true;
    planksGroup.add(plank);
  }
  planksGroup.visible = false;
  root.add(planksGroup);

  // Soil Mound (Gundukan tanah sejengkal penanda kubur)
  const soilMound = new THREE.Mesh(new THREE.CylinderGeometry(0.75, 1.15, 0.5, 18), earthMat);
  soilMound.scale.set(1, 0.7, 2.8);
  soilMound.position.set(0, 1.55, 0);
  soilMound.visible = false;
  root.add(soilMound);

  return {
    root,
    burialParts: {
      shroudedBody,
      planksGroup,
      soilMound,
      knotsGroup,
    },
  };
}

export function buildSceneForActivity(
  activity: SimActivityId,
  maxAniso: number,
  gender: Gender
): SceneRefs {
  switch (activity) {
    case 'pengenalan':
      return buildSuppliesStage(maxAniso, gender);
    case 'memandikan':
      return buildBathingStage(maxAniso, gender);
    case 'mengafani':
      return buildShroudingStage(maxAniso, gender);
    case 'menyolatkan':
      return buildPrayerHallStage(maxAniso, gender);
    case 'menguburkan':
      return buildBurialStage();
  }
}
