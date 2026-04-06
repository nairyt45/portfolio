const scene =
new THREE.Scene()



const camera =
new THREE.PerspectiveCamera(

75,

window.innerWidth /
window.innerHeight,

0.1,

1000

)



const renderer =
new THREE.WebGLRenderer({

canvas:

document.querySelector("#bg")

})



renderer.setSize(

window.innerWidth,

window.innerHeight

)



camera.position.z = 5



const geometry =
new THREE.TorusGeometry(

2,

0.5,

16,

100

)



const material =
new THREE.MeshBasicMaterial({

color:0x00ffff,

wireframe:true

})



const torus =
new THREE.Mesh(

geometry,

material

)



scene.add(torus)



function animate(){

requestAnimationFrame(animate)



torus.rotation.x += 0.01

torus.rotation.y += 0.01



renderer.render(

scene,

camera

)

}



animate()



window.addEventListener(

"resize",

function(){

renderer.setSize(

window.innerWidth,

window.innerHeight

)



camera.aspect =
window.innerWidth /
window.innerHeight



camera.updateProjectionMatrix()

})