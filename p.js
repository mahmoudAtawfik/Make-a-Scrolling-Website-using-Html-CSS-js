let star = document.getElementById("star");
let moon = document.getElementById("moon");
let mountains = document.getElementById("mountains");
let mountains4 = document.getElementById("mountains4");
let river5 = document.getElementById("river5");
let boat6 = document.getElementById("boat6");
let main = document.querySelector('.main')
window.onscroll = function(){
    let value = scrollY;
    star.style.left=value/2+'px';
    moon.style.top = value * 5 +'px';
    mountains.style.top = value * 1.5 +'px';
    mountains4.style.top = value * 1.5 +'px';
    river5.style.top = value  +'px';
    boat6.style.top = value  +'px';
    boat6.style.left = value*3  +'px';
    if (scrollY> 92.80000305175781){
     main.style.background="#136987"
    }else {
      main.style.background = 'linear-gradient(#260318,#280108)';

    }
}