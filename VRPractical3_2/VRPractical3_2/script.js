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

   
  car = document.getElementById("car"); 
  car.x = 0.5
  car.dx = 0.02;
  loop();
  car.addEventListener("click",function(){
    car.fly = true;

})

loop();
})

function loop(){
  if(snowman.rotate){
    snowman.r += snowman.dr;
    snowman.setAttribute("rotation",{x:0, y: snowman.r, z:0});
  }
  if(car.fly){
    car.x += balloon2.dx;
    car.setAttribute("position",{x:car, y:0, z:0});
  }
  

    
  window.requestAnimationFrame(loop);
}
