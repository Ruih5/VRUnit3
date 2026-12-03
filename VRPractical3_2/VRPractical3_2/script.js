let snowman,car;

window.addEventListener("DOMContentLoaded",function() {
  snowman = document.getElementById("snowman")
  snowman.r = 0;
  snowman.dr = 1;
   snowman.addEventListener("mouseenter",function(){
    snowman.rotate = true;
   })
    snowman.addEventListener("mouseleave",function(){
    snowman.rotate = false;
   })




loop();
})

function loop(){
  if(snowman.rotate){
    snowman.r += snowman.dr;
    snowman.setAttribute("rotation",{x:0, y: snowman.r, z:0});
  }

    
  window.requestAnimationFrame(loop);
}
