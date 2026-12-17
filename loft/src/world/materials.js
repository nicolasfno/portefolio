import * as THREE from 'three';
import samouraiUrl from '../../../assets/classic/dessins/samourai.png';
import masqueOniUrl from '../../../assets/classic/dessins/masque-oni.png';
import lapinUrl from '../../../assets/classic/dessins/lapin.png';
import dragonUrl from '../../../assets/classic/dessins/dragon.png';
import chienDemonUrl from '../../../assets/classic/dessins/chien-demon.png';
import {
  neonLogoTexture,
  paintingTexture,
  cityTextureDusk,
  neonTextTexture,
  neonShapeTexture,
  graffitiTexture
} from './textures.js';

const BASE = import.meta.env.BASE_URL;

function tile(tex, rx, ry, rot = 0) {
  const t = tex.clone();
  t.wrapS = THREE.RepeatWrapping;
  t.wrapT = THREE.RepeatWrapping;
  t.repeat.set(rx, ry);
  t.rotation = rot;
  t.needsUpdate = true;
  return t;
}

function pbr(base, opts = {}) {
  const mat = new THREE.MeshStandardMaterial({
    map: base.map,
    normalMap: base.nor,
    roughnessMap: base.rough,
    roughness: 1,
    metalness: 0,
    ...opts
  });
  if (opts.color) mat.color.set(opts.color);
  return mat;
}

function retile(mat, rx, ry, rot = 0) {
  const c = mat.clone();
  c.map = tile(mat.map, rx, ry, rot);
  c.normalMap = tile(mat.normalMap, rx, ry, rot);
  c.roughnessMap = tile(mat.roughnessMap, rx, ry, rot);
  c.needsUpdate = true;
  return c;
}

async function chargerIllustrations(maxAniso) {
  const loader = new THREE.TextureLoader();
  const load = async (url) => {
    const tex = await loader.loadAsync(url);
    tex.colorSpace = THREE.SRGBColorSpace;
    tex.anisotropy = maxAniso;
    return tex;
  };
  const [samouraiTex, masqueOniTex, lapinTex, dragonTex, chienDemonTex] = await Promise.all([
    load(samouraiUrl),
    load(masqueOniUrl),
    load(lapinUrl),
    load(dragonUrl),
    load(chienDemonUrl)
  ]);
  const artMat = (map) => new THREE.MeshStandardMaterial({
    map,
    roughness: 0.86,
    metalness: 0,
    side: THREE.DoubleSide
  });
  const printMat = (map) => new THREE.MeshBasicMaterial({
    map,
    color: 0xcccccc,
    side: THREE.DoubleSide
  });
  return {
    artworks: {
      samourai: artMat(samouraiTex),
      masqueOni: artMat(masqueOniTex),
      lapin: artMat(lapinTex),
      dragon: artMat(dragonTex),
      chienDemon: artMat(chienDemonTex)
    },
    artworksPanel: {
      samourai: printMat(samouraiTex),
      masqueOni: printMat(masqueOniTex),
      lapin: printMat(lapinTex),
      dragon: printMat(dragonTex),
      chienDemon: printMat(chienDemonTex)
    }
  };
}

export async function createMaterials(renderer) {
  const loader = new THREE.TextureLoader();
  const maxAniso = renderer.capabilities.getMaxAnisotropy();

  const load = async (file, srgb) => {
    const t = await loader.loadAsync(BASE + 'textures/' + file);
    t.wrapS = THREE.RepeatWrapping;
    t.wrapT = THREE.RepeatWrapping;
    t.anisotropy = maxAniso;
    t.colorSpace = srgb ? THREE.SRGBColorSpace : THREE.NoColorSpace;
    return t;
  };

  const [brickMap, brickNor, brickRough] = await Promise.all([
    load('brick_diff.jpg', true), load('brick_nor.jpg', false), load('brick_rough.jpg', false)
  ]);
  const [floorMap, floorNor, floorRough] = await Promise.all([
    load('floor_diff.jpg', true), load('floor_nor.jpg', false), load('floor_rough.jpg', false)
  ]);
  const [concMap, concNor, concRough] = await Promise.all([
    load('concrete_diff.jpg', true), load('concrete_nor.jpg', false), load('concrete_rough.jpg', false)
  ]);
  const [leatherMap, leatherNor, leatherRough] = await Promise.all([
    load('leather_diff.jpg', true), load('leather_nor.jpg', false), load('leather_rough.jpg', false)
  ]);
  const [screenCodeTex, screenGameVTex, screenGameTex, screenDrawingTex, sketchWipTex, rugTex] = await Promise.all([
    load('screen_code.png', true), load('screen_game_v.png', true), load('screen_game.png', true),
    load('screen_drawing.png', true), load('sketch_wip.png', true), load('rug.png', true)
  ]);

  const m = {};

  m.brick = pbr({ map: brickMap, nor: brickNor, rough: brickRough }, { color: 0x78645c, roughness: 1 });
  m.brickLeft = retile(m.brick, 4.2, 2.6);
  m.brickBack = retile(m.brick, 2.2, 2.6);
  m.brickSmall = retile(m.brick, 1.4, 1.2);

  m.floor = pbr({ map: floorMap, nor: floorNor, rough: floorRough }, { color: 0x5f4b3f, roughness: 1 });
  m.floorTiled = retile(m.floor, 3.2, 2.4, Math.PI / 2);

  m.concrete = pbr({ map: concMap, nor: concNor, rough: concRough }, { color: 0x393842, roughness: 1 });
  m.concreteTiled = retile(m.concrete, 1.6, 1.4);

  m.leather = pbr({ map: leatherMap, nor: leatherNor, rough: leatherRough }, { color: 0xb87345, roughness: 0.7 });

  m.steel = new THREE.MeshStandardMaterial({ color: 0x15151a, metalness: 0.85, roughness: 0.36 });
  m.steelLight = new THREE.MeshStandardMaterial({ color: 0x2c2c34, metalness: 0.8, roughness: 0.4 });
  m.brass = new THREE.MeshStandardMaterial({ color: 0xb8873a, metalness: 1, roughness: 0.28 });
  m.oak = new THREE.MeshStandardMaterial({ color: 0x5a3822, roughness: 0.55 });
  m.oakDark = new THREE.MeshStandardMaterial({ color: 0x332016, roughness: 0.62 });
  m.beamWood = new THREE.MeshStandardMaterial({ color: 0x4a2c19, roughness: 0.72 });
  m.plaster = new THREE.MeshStandardMaterial({ color: 0x241a38, roughness: 0.92 });
  m.plasterDark = new THREE.MeshStandardMaterial({ color: 0x181126, roughness: 0.95 });
  m.black = new THREE.MeshStandardMaterial({ color: 0x0b0b0f, roughness: 0.45, metalness: 0.3 });
  m.plastic = new THREE.MeshStandardMaterial({ color: 0x14141b, roughness: 0.5, metalness: 0.15 });
  m.paper = new THREE.MeshStandardMaterial({ color: 0xf1e7d3, roughness: 0.92, side: THREE.DoubleSide });
  m.paperKraft = new THREE.MeshStandardMaterial({ color: 0xc9ad84, roughness: 0.95, side: THREE.DoubleSide });
  m.cork = new THREE.MeshStandardMaterial({ color: 0xa8794a, roughness: 0.95 });
  m.fabric = new THREE.MeshStandardMaterial({ color: 0x4b3d72, roughness: 0.95 });
  m.fabricPale = new THREE.MeshStandardMaterial({ color: 0xb9aed2, roughness: 0.95 });
  m.fabricDark = new THREE.MeshStandardMaterial({ color: 0x1d1a2a, roughness: 0.95 });
  m.plant = new THREE.MeshStandardMaterial({ color: 0x2e6a43, roughness: 0.8, side: THREE.DoubleSide });
  m.plantLight = new THREE.MeshStandardMaterial({ color: 0x4c8a5a, roughness: 0.8, side: THREE.DoubleSide });
  m.leafDark = new THREE.MeshStandardMaterial({ color: 0x103d1d, roughness: 0.55, side: THREE.DoubleSide });
  m.leafMid = new THREE.MeshStandardMaterial({ color: 0x1f6330, roughness: 0.55, side: THREE.DoubleSide });
  m.leafLight = new THREE.MeshStandardMaterial({ color: 0x3e8b4a, roughness: 0.6, side: THREE.DoubleSide });
  m.stemGreen = new THREE.MeshStandardMaterial({ color: 0x1b4b25, roughness: 0.65 });
  m.soil = new THREE.MeshStandardMaterial({ color: 0x1a120d, roughness: 1 });
  m.ceramicCream = new THREE.MeshStandardMaterial({ color: 0xb8a98e, roughness: 0.42 });
  m.ceramicDark = new THREE.MeshStandardMaterial({ color: 0x1a1e22, roughness: 0.34 });
  m.ceramicSage = new THREE.MeshStandardMaterial({ color: 0x52654f, roughness: 0.45 });
  m.basket = new THREE.MeshStandardMaterial({ color: 0x5e3d24, roughness: 0.95 });
  m.leatherWarm = m.leather.clone();
  m.leatherWarm.color.set(0xd28d5a);
  m.throwMagenta = new THREE.MeshStandardMaterial({ color: 0x6b1736, roughness: 0.92 });
  m.throwMustard = new THREE.MeshStandardMaterial({ color: 0x9a6415, roughness: 0.9 });
  m.terracotta = new THREE.MeshStandardMaterial({ color: 0x7a3f26, roughness: 0.85 });
  m.rug = new THREE.MeshStandardMaterial({ color: 0x2a2238, roughness: 1 });
  m.rugSurface = new THREE.MeshStandardMaterial({ map: rugTex, roughness: 1 });

  m.neonViolet = new THREE.MeshBasicMaterial({ color: 0x9b6bff, toneMapped: false });
  m.neonCyan = new THREE.MeshBasicMaterial({ color: 0x6fe9ff, toneMapped: false });
  m.warmGlow = new THREE.MeshBasicMaterial({ color: 0xffc27a, toneMapped: false });
  m.screenCode = new THREE.MeshBasicMaterial({ map: screenCodeTex, toneMapped: false });
  m.screenGameV = new THREE.MeshBasicMaterial({ map: screenGameVTex, toneMapped: false });
  m.screenGame = new THREE.MeshBasicMaterial({ map: screenGameTex, toneMapped: false });
  m.screenDrawing = new THREE.MeshBasicMaterial({ map: screenDrawingTex, toneMapped: false });
  m.sketchWip = new THREE.MeshStandardMaterial({ map: sketchWipTex, roughness: 0.92 });
  m.screen = m.screenCode;
  m.pcGlow = new THREE.MeshBasicMaterial({ color: 0x7b4dff, toneMapped: false });
  m.concreteColumn = new THREE.MeshStandardMaterial({ color: 0x2c2b33, roughness: 0.88 });
  m.neonPink = new THREE.MeshBasicMaterial({ color: 0xff5ad8, toneMapped: false });
  m.neonWarmWhite = new THREE.MeshBasicMaterial({ color: 0xfff1d6, toneMapped: false });
  m.graffiti = new THREE.MeshStandardMaterial({ map: graffitiTexture(), transparent: true, opacity: 0.72, color: 0x9a96a0, roughness: 0.9, depthWrite: false });
  m.neonPlay = new THREE.MeshBasicMaterial({ map: neonTextTexture('PLAY', '#ffe4fb', '#ff4fd8', 150), transparent: true, toneMapped: false, depthWrite: false, side: THREE.DoubleSide });
  m.neonDiamond = new THREE.MeshBasicMaterial({ map: neonShapeTexture('diamond'), transparent: true, toneMapped: false, depthWrite: false, side: THREE.DoubleSide });
  m.cityTex = cityTextureDusk();
  m.neonLogo = new THREE.MeshBasicMaterial({ map: neonLogoTexture(), transparent: true, toneMapped: false, depthWrite: false, side: THREE.DoubleSide });
  m.painting = new THREE.MeshStandardMaterial({ map: paintingTexture(), roughness: 0.9 });

  const { artworks, artworksPanel } = await chargerIllustrations(maxAniso);
  m.artworks = artworks;
  m.artworksPanel = artworksPanel;

  return m;
}
