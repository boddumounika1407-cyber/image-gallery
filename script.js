// Filter Function

function filterImages(category){

  let images = document.querySelectorAll('.image');

  images.forEach((image)=>{

    if(category === 'all'){
      image.style.display = 'block';
    }
    else{
      if(image.classList.contains(category)){
        image.style.display = 'block';
      }
      else{
        image.style.display = 'none';
      }
    }

  });

}


// Active Button

let buttons = document.querySelectorAll('.menu button');

buttons.forEach((button)=>{

  button.addEventListener('click', ()=>{

    buttons.forEach((btn)=>{
      btn.classList.remove('active');
    });

    button.classList.add('active');

  });

});


// Lightbox

let galleryImages = document.querySelectorAll('.image img');
let lightbox = document.getElementById('lightbox');
let lightboxImg = document.getElementById('lightbox-img');
let closeBtn = document.querySelector('.close');

galleryImages.forEach((img)=>{

  img.addEventListener('click', ()=>{

    lightbox.style.display = 'flex';
    lightboxImg.src = img.src;

  });

});


// Close Lightbox

closeBtn.addEventListener('click', ()=>{

  lightbox.style.display = 'none';

});


// Close on Background Click

lightbox.addEventListener('click', (e)=>{

  if(e.target !== lightboxImg){
    lightbox.style.display = 'none';
  }

});