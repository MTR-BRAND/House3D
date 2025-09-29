import * as THREE from "three"
import { OrbitControls } from "https://esm.sh/three/examples/jsm/controls/OrbitControls.js";
const textureLoader = new THREE.TextureLoader() 

// scene 
const scene = new THREE.Scene()


// camera 
const camera = new THREE.PerspectiveCamera(
  75,
  window.innerWidth / window.innerHeight,
  0.1,
  1000
)

camera.position.z = 6

// full construction 
// cube
const cubeGeo = new THREE.BoxGeometry(3.5,3,3.4)
const cubeTexture = textureLoader.load('public/txture/red_brick_diff_4k.jpg')
const cubeMaterial = new THREE.MeshStandardMaterial({
  // color : "crimson"
  map : cubeTexture,
  normalMap : textureLoader.load('public/txture/red_brick_nor_dx_4k.jpg'),
  roughnessMap : textureLoader.load('public/txture/red_brick_rough_4k.jpg'),
  roughness : 0.7

})
const cube = new THREE.Mesh(cubeGeo , cubeMaterial)
scene.add(cube)

// roof
const coneGeo = new THREE.ConeGeometry(3, 2, 4)
  const roofTextur = textureLoader.load('public/txture/roof_09_diff_4k.jpg')
const coneMaterial = new THREE.MeshStandardMaterial(
  {
    map : roofTextur,
    roughnessMap : textureLoader.load('public/txture/roof_09_nor_gl_4k.jpg'),
  }
)
const cone = new THREE.Mesh(coneGeo, coneMaterial)
cone.position.set(0,2.5,0)
cone.rotation.set(0,0.8,0)
scene.add(cone)

const doorGeo = new THREE.BoxGeometry(1,1.5,1)
const doorTxture = textureLoader.load('public/txture/wood_peeling_paint_weathered_diff_4k.jpg')
const doorNormal = textureLoader.load('public/txture/wood_peeling_paint_weathered_nor_gl_4k.jpg')
const doorMaterial = new THREE.MeshStandardMaterial({
  map : doorTxture,
  normalMap : doorNormal
})
const door = new THREE.Mesh(doorGeo, doorMaterial)
door.position.set(0,-0.6,1.25)
scene.add(door)


const floorGeo = new THREE.PlaneGeometry(100,100,2)
const floorTexture = textureLoader.load('public/txture/coast_sand_rocks_02_diff_4k.jpg')
const floorNormal = textureLoader.load('public/txture/red_brick_diff_4k.jpg')

const floorMaterial = new THREE.MeshStandardMaterial({
  map : floorTexture,
  normalMap : floorNormal,
})
const floor = new THREE.Mesh(floorGeo,floorMaterial)
floor.rotation.set(-Math.PI / 2,0,0)
floor.position.set(0,-1.5,0)
scene.add(floor)


const stoneTexture1 = textureLoader.load('public/txture/lichen_rock_diff_4k.jpg')
const stoneNormal1 = textureLoader.load('public/txture/lichen_rock_nor_gl_4k.jpg')
const Stone1 = new THREE.Mesh(new THREE.SphereGeometry(0.50, 15, 16), new THREE.MeshStandardMaterial({map : stoneTexture1 , normalMap : stoneNormal1})) 
Stone1.position.set(-1,-1.2,2)
scene.add(Stone1)

const stoneTexture2 = textureLoader.load('public/txture/lichen_rock_diff_4k.jpg')
const stoneNormal2 = textureLoader.load('public/txture/lichen_rock_nor_gl_4k.jpg')
const Stone2 = new THREE.Mesh(new THREE.SphereGeometry(0.28, 15, 16), new THREE.MeshStandardMaterial({map : stoneTexture2 , normalMap : stoneNormal2})) 
Stone2.position.set(-1.6,-1.3,1.90)
scene.add(Stone2)







//light section
const lightA = new THREE.AmbientLight("white" ,1)
scene.add(lightA)


const light = new THREE.DirectionalLight('white' , 2)
light.position.set(0,2,2)
scene.add(light)
// full construction 




// renderer
const canvas = document.querySelector("#myCanvas")
const renderer = new THREE.WebGLRenderer({canvas : canvas, antialias : true})
renderer.setSize(window.innerWidth, window.innerHeight)


const controls = new OrbitControls(camera,canvas)
controls.enableDamping = true;


function animate(){
  requestAnimationFrame(animate)
  controls.update()
  renderer.render(scene , camera)
}
animate()


