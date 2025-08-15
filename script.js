

gsap.registerPlugin(ScrollTrigger);

const frames ={
    currentIndex: 0,
    maxIndex: 1345,
}

let loadedImages = 0;
const images = [];
function preloadImages(){
    for(let i = 1; i <= frames.maxIndex; i++){
        imgUrl = `extracted/frame_${i.toString().padStart(4, '0')}.jpeg`;
        const img = new Image();
        img.src = imgUrl;
        img.onload = () => {
            loadedImages++;
            if(loadedImages === frames.maxIndex){
                loadImages(frames.currentIndex);
            }
            
        }
        images.push(img);
    }
}

const canvas = document.querySelector('canvas');
const ctx = canvas.getContext('2d');

function loadImages(index){
    if(index < 0 || index <= frames.maxIndex){
        const img = images[index];
        canvas.width = window.innerWidth;
        canvas.height = window.innerHeight;

        const scaleX = canvas.width / img.width;
        const scaleY = canvas.height / img.height;
        const scale = Math.max(scaleX,scaleY);
        const newWidth = img.width * scale;
        const newHeight = img.height * scale;

        const offsetX = (canvas.width - newWidth) / 2;
        const offsetY = (canvas.height - newHeight) / 2;
        ctx.clearRect(0,0,canvas.width,canvas.height);
        ctx.imageSmoothingEnabled = true;
        ctx.imageSmoothingQuality = 'high';
        ctx.drawImage(img,offsetX,offsetY,newWidth,newHeight);
        frames.currentIndex= index;
        
    }
}

function startanimation(){
    const tl = gsap.timeline({
        scrollTrigger:{
            trigger: '.parent',
            start: 'top top',
            scrub: 4,
        }
    })
    tl.to(frames,{
        currentIndex: frames.maxIndex,
        onUpdate: () => {
            loadImages(Math.floor(frames.currentIndex));
        }
    })
}






preloadImages();
startanimation();