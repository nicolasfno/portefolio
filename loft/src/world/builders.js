import * as THREE from 'three';
import { RoundedBoxGeometry } from 'three/addons/geometries/RoundedBoxGeometry.js';

// Blender (x, y, z) -> three (x, z, y). Ce reflet inverse le sens des rotations :
// un euler XYZ Blender (rx, ry, rz) devient RotY(-rz) * RotZ(-ry) * RotX(-rx).
export function applyBlenderRotation(mesh, rot) {
  const m = new THREE.Matrix4()
    .makeRotationY(-rot[2])
    .multiply(new THREE.Matrix4().makeRotationZ(-rot[1]))
    .multiply(new THREE.Matrix4().makeRotationX(-rot[0]));
  mesh.quaternion.setFromRotationMatrix(m);
  return mesh;
}

export function box(parent, size, pos, mat, opts = {}) {
  const mesh = new THREE.Mesh(new THREE.BoxGeometry(size[0], size[1], size[2]), mat);
  mesh.position.set(pos[0], pos[1], pos[2]);
  if (opts.rot) mesh.rotation.set(opts.rot[0], opts.rot[1], opts.rot[2]);
  if (opts.brot) applyBlenderRotation(mesh, opts.brot);
  mesh.castShadow = opts.cast !== false;
  mesh.receiveShadow = opts.receive !== false;
  if (opts.name) mesh.name = opts.name;
  parent.add(mesh);
  return mesh;
}

export function rbox(parent, size, radius, pos, mat, opts = {}) {
  const mesh = new THREE.Mesh(
    new RoundedBoxGeometry(size[0], size[1], size[2], opts.segments || 3, radius),
    mat
  );
  mesh.position.set(pos[0], pos[1], pos[2]);
  if (opts.rot) mesh.rotation.set(opts.rot[0], opts.rot[1], opts.rot[2]);
  if (opts.brot) applyBlenderRotation(mesh, opts.brot);
  mesh.castShadow = opts.cast !== false;
  mesh.receiveShadow = opts.receive !== false;
  if (opts.name) mesh.name = opts.name;
  parent.add(mesh);
  return mesh;
}

export function cyl(parent, radiusTop, radiusBottom, height, pos, mat, opts = {}) {
  const mesh = new THREE.Mesh(
    new THREE.CylinderGeometry(radiusTop, radiusBottom, height, opts.segments || 24, 1, !!opts.open),
    mat
  );
  mesh.position.set(pos[0], pos[1], pos[2]);
  if (opts.rot) mesh.rotation.set(opts.rot[0], opts.rot[1], opts.rot[2]);
  if (opts.brot) applyBlenderRotation(mesh, opts.brot);
  mesh.castShadow = opts.cast !== false;
  mesh.receiveShadow = opts.receive !== false;
  if (opts.name) mesh.name = opts.name;
  parent.add(mesh);
  return mesh;
}

export function sphere(parent, radius, pos, mat, opts = {}) {
  const mesh = new THREE.Mesh(new THREE.SphereGeometry(radius, opts.seg || 24, opts.rings || 16), mat);
  mesh.position.set(pos[0], pos[1], pos[2]);
  if (opts.scale) mesh.scale.set(opts.scale[0], opts.scale[1], opts.scale[2]);
  if (opts.rot) mesh.rotation.set(opts.rot[0], opts.rot[1], opts.rot[2]);
  if (opts.brot) applyBlenderRotation(mesh, opts.brot);
  mesh.castShadow = opts.cast !== false;
  mesh.receiveShadow = opts.receive !== false;
  parent.add(mesh);
  return mesh;
}

export function plane(parent, size, pos, mat, opts = {}) {
  const mesh = new THREE.Mesh(new THREE.PlaneGeometry(size[0], size[1]), mat);
  mesh.position.set(pos[0], pos[1], pos[2]);
  if (opts.rot) mesh.rotation.set(opts.rot[0], opts.rot[1], opts.rot[2]);
  if (opts.brot) applyBlenderRotation(mesh, opts.brot);
  mesh.castShadow = !!opts.cast;
  mesh.receiveShadow = opts.receive !== false;
  if (opts.name) mesh.name = opts.name;
  parent.add(mesh);
  return mesh;
}

export function tubeBetween(parent, a, b, radius, mat, opts = {}) {
  const start = new THREE.Vector3(a[0], a[1], a[2]);
  const end = new THREE.Vector3(b[0], b[1], b[2]);
  const dir = new THREE.Vector3().subVectors(end, start);
  const len = dir.length();
  const mesh = new THREE.Mesh(
    new THREE.CylinderGeometry(radius, radius, len, opts.segments || 12),
    mat
  );
  mesh.position.copy(start).addScaledVector(dir, 0.5);
  mesh.quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), dir.normalize());
  mesh.castShadow = opts.cast !== false;
  mesh.receiveShadow = opts.receive !== false;
  parent.add(mesh);
  return mesh;
}

export function atlasPlane(parent, width, height, cell, pos, rot, mat, atlas) {
  const geo = new THREE.PlaneGeometry(width, height);
  const cols = atlas.cols || 4;
  const rows = atlas.rows || 4;
  const col = cell % cols;
  const row = Math.floor(cell / cols) % rows;
  const u0 = col / cols;
  const u1 = (col + 1) / cols;
  const v1 = 1 - row / rows;
  const v0 = 1 - (row + 1) / rows;
  const uv = geo.attributes.uv;
  uv.setXY(0, u0, v0);
  uv.setXY(1, u1, v0);
  uv.setXY(2, u0, v1);
  uv.setXY(3, u1, v1);
  uv.needsUpdate = true;
  const mesh = new THREE.Mesh(geo, mat);
  mesh.position.set(pos[0], pos[1], pos[2]);
  mesh.rotation.set(rot[0], rot[1], rot[2]);
  mesh.castShadow = true;
  mesh.receiveShadow = true;
  parent.add(mesh);
  return mesh;
}
