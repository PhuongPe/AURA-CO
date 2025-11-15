
    document.addEventListener('DOMContentLoaded', function(){
      const car = document.querySelector('#newCollection');
      if(car){
        car.addEventListener('mouseenter', ()=>{ const b = bootstrap.Carousel.getInstance(car); if(b) b.pause(); });
        car.addEventListener('mouseleave', ()=>{ const b = bootstrap.Carousel.getInstance(car); if(b) b.cycle(); });
      }
    });
