
let images=[
    "https://www.geoado.com/wp-content/uploads/2015/02/Spider-Man-Marvel.jpg",
    "https://images.radio-canada.ca/q_auto,w_700/v1/ici-info/16x9/spiderman-across-spiderverse.png",
    "https://i0.wp.com/www.vga4a.com/wp-content/uploads/Spider-Man-1-1.jpg?resize=780%2C470&ssl=1"
];

const storedimages = JSON.parse(localStorage.getItem("images"));
if(storedimages){
    images =storedimages;
}
const container= document.getElementById("img-container");
container.innerHTML=`<img src=${images[0] }class="image" alt="image id="image"/>`;
const img=document.getElementById("image");
let index= 0;
img.addEventListener("click",()=>{
    if (index< images.length-1){
        index++;
    }else
    {
        index=0;
    }
    img.src=images[index]
});
document.getElementById("add").addEventListener(
    "click",()=>{
        const inputValue= ocument.getElementById("new-img").value;
        images.push(inputValue);
        localStorage.setItem("images", JSON.stringify(images));
    }
)

