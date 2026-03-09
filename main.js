 const bikeData = [
    {
        name : "Yamaha MT-15",
        type :"ADVENTURE",
        price : 200,
        mileage : "40 KMPL",
        image : "images/Bike-1.png",
        tag : "Free Cancelation",
    },
    {
        name : "Bajaj Pulser NS200",
        type :"ADVENTURE",
        price : 220,
       // mileage : "40 KMPL",
        image : "images/Bike-2.png",
        tag : "Free Cancelation",
    },
    {
        name : "Honda SP-125",
        type :"ADVENTURE",
        price : 180,
       // mileage : "40 KMPL",
        image : "images/Bike-3.png",
        tag : "Free Cancelation",
    },
    {
        name : "R.Enfield Classic 350",
        type :"ADVENTURE",
        price : 260,
       // mileage : "40 KMPL",
        image : "images/Bike-4.png",
        tag : "Free Cancelation",
    },
    {
        name : "Hero Splendor Plus",
        type :"ADVENTURE",
        price : 180,
       // mileage : "40 KMPL",
        image : "images/Bike-5.png",
        tag : "Free Cancelation",
    },
    {
        name : "Royal Enfield Hunter 350",
        type :"ADVENTURE",
        price : 300,
       // mileage : "40 KMPL",
        image : "images/Bike-6.png",
        tag : "Free Cancelation",
    },
    {
        name : "KTM Duke 390",
        type :"SPORTS",
        price : 250,
       // mileage : "40 KMPL",
        image : "images/Bike-7.png",
        tag : "Free Cancelation",
    },
    {
        name : "TVS Jupitor 125",
        type :"SCOOTY",
        price : 160,
       // mileage : "40 KMPL",
        image : "images/Bike-8.png",
        tag : "Free Cancelation",
    },
 ];


 //Function to create bike box element
 const createBikeBox = (bike) => `
 <div class="bike-box">
            <img src="${bike.image}" alt="" class="box-img" />
            <div class="title-price">
                <div class="title-data">
                    <h2>${bike.name}</h2>
                    <p>${bike.type}</p>
                </div>
                <h3 class="bike-price">${bike.price}<span>Rs/Hour</span></h3>
            </div>
            <a href="#" class="book-btn">Book Bike</a>
            <span class="tag">${bike.tag}</span>
        </div>
`;

const bikeContent = document.querySelector('.bikes-content');

bikeData.forEach((bike) => {
    const bikeBoxHtml = createBikeBox(bike);
    bikeContent.insertAdjacentHTML('beforeend',bikeBoxHtml);
});


var swiper = new Swiper(".destination-container", {
    slidePerView: 1,
      spaceBetween: 10,
      autoplay: {
        delay: 2500,
        disableOnInteraction: false,
      },
      pagination: {
        el: ".swiper-pagination",
        dynamicsBullets: true,
        clickable: true,
      },
      breakpoints: {
        280: {
            slidesPerView: 1,
            spaceBetween: 10,
        },
         320: {
            slidesPerView: 1,
            spaceBetween: 10,
        },
         510: {
            slidesPerView: 2,
            spaceBetween: 10,
        },
         750: {
            slidesPerView: 3,
            spaceBetween: 15,
        },
         900: {
            slidesPerView: 4,
            spaceBetween: 20,
        },
      }
    });
 
 

 let menu = document.querySelector(".menu-icon");
 let navbar = document.querySelector(".navbar");

 menu.onclick = () => {
    navbar.classList.toggle("open-menu");
    menu.classList.toggle("move");

 }
 document.querySelector('.btnLogin-popup').addEventListener('click', () => {
  window.location.href = 'booking.html';
});
