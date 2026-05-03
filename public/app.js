const images = ['1.jpg', '2.jpg', '3.jpg', '4.jpg', '5.jpg', '6.jpg', '7.jpg'];
const targetImages = document.querySelector('.recipe-image img');
let i = 1;

targetImages.addEventListener ('click', () => {

    targetImages.style.opacity = '0';

    setTimeout(() => {

         if(i === images.length - 1) {
             i = 0;
         }
    
        
     targetImages.src = 'images/' + images[i];
     i++;


      targetImages.style.opacity = '1';
        

    }, 500);


});