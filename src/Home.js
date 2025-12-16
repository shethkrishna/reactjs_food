import React, { useEffect, useRef } from "react";
// import Tropicalfruits_63 from "./assets/Tropicalfruits_63.jpg";
// import Tropicalfruits_64 from "./assets/Tropicalfruits_64.jpg";
import eco100 from "./assets/eco100.png";
import { Swiper, SwiperSlide } from 'swiper/react';
import 'swiper/css';
import 'swiper/css/free-mode';
import 'swiper/css/pagination';
import 'swiper/css/navigation';
import { FreeMode, Pagination,
    Navigation, Scrollbar 
} from 'swiper/modules';
import pro1 from './assets/pro1.jpg';
import pro2 from './assets/pro2.jpg';
import pro3 from './assets/pro3.jpg';
import pro4 from './assets/pro4.jpg';
import pro5 from './assets/pro5.jpg';
import pro6 from './assets/pro6.jpg';
import pro7 from './assets/pro7.jpg';
import pro8 from './assets/pro8.jpg';
import organic from './assets/organic.png';
import plastic_restrict from './assets/plastic_restrict.png';
import home_grown from './assets/home_grown.png';
import homemade from './assets/homemade.png';
import client1 from './assets/client1.png';
import client2 from './assets/client2.png';
import client3 from './assets/client3.png';
import client4 from './assets/client4.png';
import client5 from './assets/client5.png';
import gsap from 'gsap';
import {useGSAP} from '@gsap/react'
import  { ScrollTrigger} from "gsap/ScrollTrigger";
// import super_deal_background from './assets/super_deal_background.jpg';
// import discountimg1 from './assets/discountimg1.jpg';
// import discountimg2 from './assets/discountimg2.jpg';

// const StyledNextButton = styled.div`
//   right: -30px;
//   top: 50%;
//   transform: translateY(-50%);
//   color: #000;
//   font-size: 24px;
// `;

// const StyledPrevButton = styled.div`
//   left: -30px;
//   top: 50%;
//   transform: translateY(-50%);
//   color: #000;
//   font-size: 24px;
// `;
function Home() {
    const boxRef = useRef(null);
    const offer1Ref = useRef(null);
    const offer2Ref = useRef(null);
    const offer3Ref = useRef(null);
    const offer4Ref = useRef(null);

   useGSAP(() => {
    const tl = gsap.timeline();
   gsap.from(".menu2, .offer1",{
        x: -15,
        duration: 2,

    })
   gsap.from(".megasale-on-fruit",{
        y: 15,
        duration: 2,
    })

   gsap.from(".sale-on-fruit, .offer2",{
        x: 15,
        duration: 2
    })
    tl.from(".product", {
        y: 50,
        duration: 3,
        ScrollTrigger:{
            trigger: ".product"
        }
    })
    tl.from(".product-detail", {
        y: 20,
        duration: 3,
        ScrollTrigger:{
            trigger: ".product-detail",
            scrub: true
        }
    })
    tl.from(".discount .details", {
        // opacity: 0,
        y: 100,
        duration: 3,
        ScrollTrigger:{
            trigger: ".discount .details",
            scrub: true
        }
    })
    tl.from(".best-deal ", {
        // opacity: 0,
        y: 20,
        duration: 4,
        ScrollTrigger:{
            trigger: ".best-deal ",
            scrub: true
        }
    })
    tl.from(" .best-deal .details", {
       
        y: 50,
        duration: 4,
        ScrollTrigger:{
            trigger: ".best-deal .details",
            scrub: true
        }
    })
    tl.from(".featured-product",{
        y: 50,
        duration: 3,
        ScrollTrigger:{
            trigger: ".product"
        }
    })
    tl.from(".sale-organicjuice",{
        y: 40,
        duration: 3,
        ScrollTrigger:{
            trigger: ".product"
        }
    })
   })
      return (
    <div className="container">

      <div className="row justify-content-between" ref={boxRef}>
        <div className="col-2">
          <div className="menu2 shadow">
            <a href="">
              {" "}
              <i className="fa-solid fa-leaf"></i> Vegetables{" "}
            </a>
            <a href="">
              {" "}
              <i className="fa-regular fa-lemon"></i> Fruits{" "}
            </a>
            <a href="">
              {" "}
              <i className="fa-solid fa-bowl-food"></i> Organic Food{" "}
            </a>
            <a href="">
              {" "}
              <i className="fa-solid fa-bowl-food"></i> Caned Organic{" "}
            </a>
            <a href="">
              {" "}
              <i className="fa-solid fa-bowl-food"></i> Mashrooms{" "}
            </a>
            <a href="">
              {" "}
              <i className="fa-solid fa-bowl-food"></i> Fresh Onions{" "}
            </a>
            <a href="">
              {" "}
              <i className="fa-solid fa-bowl-food"></i> Organic Juice{" "}
            </a>
          </div>
        </div>
        <div className="col-7">
            <div className=" megasale-on-fruit">
                <img src={eco100} />
                <div className="details">
                    <span
                    style={{
                        backgroundColor: "#ff4e2d",
                        borderRadius: "50%",
                        padding: "10px",
                        fontSize: "20px",
                    }}
                    >
                    {" "}
                    %50{" "}
                    </span>
                    <p> Save Up to Flate</p>
                    <h1> Mega Sale </h1>
                    <button style={{}}> Shop Now </button>
                </div>
            </div>
        </div>
        <div className="col-3 ">
            <div className="sale-on-fruit">
               <div className="details">
                    <span
                    style={{
                        backgroundColor: "#ff4e2d",
                        padding: "5px 15px",
                        fontSize: "20px",
                    }}
                    >
                    {" "}
                    Sale{" "}
                    </span>
                    <p> Save Up to Flate</p>
                    <h1> Fresh Fruit </h1>
                    <button> Shop Now </button>
                </div>
            </div>
        </div>
      </div>

      <section className="offer">
       <div className="row">
        <div className="col-3 offer1" >
            <div className="row align-items-center">
                <div className="col-2">
                <i className="fa-solid fa-truck"></i>
                </div>
                <div className="col-10">
                    <h4> Free Shipping </h4>
                    <p> Free Ship Over $150 </p>
                </div>
            </div>
        </div>
        <div className="col-3 offer1">
        <div className="row align-items-center">
                <div className="col-2">
                <i className="fa-solid fa-cart-shopping"></i>
                </div>
                <div className="col-10">
                    <h4> Best Deal Online </h4>
                    <p> We provide a free in-home. </p>
                </div>
            </div>
            </div>
        <div className="col-3 offer2">
        <div className="row align-items-center">
                <div className="col-2">
                <i className="fa-solid fa-arrow-right-arrow-left"></i>
                </div>
                <div className="col-10">
                    <h4> 15 Days Return </h4>
                    <p> We provide a free in-home measure. </p>
                </div>
            </div>
        </div>
        <div className="col-3 offer2">
        <div className="row align-items-center">
                <div className="col-2">
                <i className="fa-solid fa-anchor"></i>
                </div>
                <div className="col-10">
                    <h4> Secure Payment </h4>
                    <p> We provide a free in-home. </p>
                </div>
            </div>
        </div>
       </div>
      </section>

      <section className="product">
        <span style={{backgroundColor: '#22c157a1', borderRadius: '10px', padding: '5px 10px', fontWeight: '500'}}> Recently Added Our Store </span>
        <h1 style={{margin: '20px 0'}}> New Products </h1>

         <div className="product-detail">
            <Swiper
                slidesPerView={4}
                spaceBetween={30}
                navigation={true}
                freeMode={true}
                pagination={{
                clickable: true,
               
                }}
                modules={[FreeMode, Pagination,
                     Navigation, Scrollbar
                    ]}
                scrollbar={{ draggable: true }}
                className="mySwiper"
            >
                <SwiperSlide>
                <div className="card" >
                    <img src={pro1} className="card-img-top"/>
                    <div className="card-body">
                        <p> Fruits, Vegetables </p>
                        <h4 className="card-title"> Food name </h4>
                        <p className="card-text">
                        <i class="fa-solid fa-star"></i>
                        <i class="fa-solid fa-star"></i>
                        <i class="fa-solid fa-star"></i>
                        <i class="fa-solid fa-star"></i>
                        <i class="fa-solid fa-star"></i>
                        </p>
                        <h5> $43.00 </h5>
                    </div>
                    </div>
                </SwiperSlide>
                <SwiperSlide>
                <div className="card" >
                    <img src={pro2} className="card-img-top"/>
                    <div className="card-body">
                        <p> Fruits, Vegetables </p>
                        <h4 className="card-title"> Food name </h4>
                        <p className="card-text">
                        <i class="fa-solid fa-star"></i>
                        <i class="fa-solid fa-star"></i>
                        <i class="fa-solid fa-star"></i>
                        <i class="fa-solid fa-star"></i>
                        <i class="fa-solid fa-star"></i>
                        </p>
                        <h5> $43.00 </h5>
                    </div>
                    </div>
                </SwiperSlide>
                <SwiperSlide>
                <div className="card" >
                    <img src={pro3} className="card-img-top"/>
                    <div className="card-body">
                        <p> Fruits, Vegetables </p>
                        <h4 className="card-title"> Food name </h4>
                        <p className="card-text">
                        <i class="fa-solid fa-star"></i>
                        <i class="fa-solid fa-star"></i>
                        <i class="fa-solid fa-star"></i>
                        <i class="fa-solid fa-star"></i>
                        <i class="fa-solid fa-star"></i>
                        </p>
                        <h5> $43.00 </h5>
                    </div>
                    </div>
                </SwiperSlide>
                <SwiperSlide>
                <div className="card" >
                    <img src={pro4} className="card-img-top"/>
                    <div className="card-body">
                        <p> Fruits, Vegetables </p>
                        <h4 className="card-title"> Food name </h4>
                        <p className="card-text">
                        <i class="fa-solid fa-star"></i>
                        <i class="fa-solid fa-star"></i>
                        <i class="fa-solid fa-star"></i>
                        <i class="fa-solid fa-star"></i>
                        <i class="fa-solid fa-star"></i>
                        </p>
                        <h5> $43.00 </h5>
                    </div>
                    </div>
                </SwiperSlide>
                <SwiperSlide>
                <div className="card" >
                    <img src={pro5} className="card-img-top"/>
                    <div className="card-body">
                        <p> Fruits, Vegetables </p>
                        <h4 className="card-title"> Food name </h4>
                        <p className="card-text">
                        <i class="fa-solid fa-star"></i>
                        <i class="fa-solid fa-star"></i>
                        <i class="fa-solid fa-star"></i>
                        <i class="fa-solid fa-star"></i>
                        <i class="fa-solid fa-star"></i>
                        </p>
                        <h5> $43.00 </h5>
                    </div>
                    </div>
                </SwiperSlide>
                <SwiperSlide>
                <div className="card" >
                        <img src={pro6} className="card-img-top"/>
                        <div className="card-body">
                        <p> Fruits, Vegetables </p>
                            <h4 className="card-title"> Food name </h4>
                            <p className="card-text">
                            <i class="fa-solid fa-star"></i>
                        <i class="fa-solid fa-star"></i>
                        <i class="fa-solid fa-star"></i>
                        <i class="fa-solid fa-star"></i>
                        <i class="fa-solid fa-star"></i>
                            </p>
                            <h5> $43.00 </h5>
                        </div>
                        </div>
                </SwiperSlide>
                <SwiperSlide>
                <div className="card" >
                    <img src={pro7} className="card-img-top"/>
                    <div className="card-body">
                        <p> Fruits, Vegetables </p>
                        <h4 className="card-title"> Food name </h4>
                        <p className="card-text">
                        <i class="fa-solid fa-star"></i>
                        <i class="fa-solid fa-star"></i>
                        <i class="fa-solid fa-star"></i>
                        <i class="fa-solid fa-star"></i>
                        <i class="fa-solid fa-star"></i>
                        </p>
                        <h5> $43.00 </h5>
                    </div>
                    </div>
                </SwiperSlide>
                <SwiperSlide>
                <div className="card" >
                    <img src={pro8} className="card-img-top"/>
                    <div className="card-body">
                        <p> Fruits, Vegetables </p>
                        <h4 className="card-title"> Food name </h4>
                        <p className="card-text"></p>
                        <i class="fa-solid fa-star"></i>
                        <i class="fa-solid fa-star"></i>
                        <i class="fa-solid fa-star"></i>
                        <i class="fa-solid fa-star"></i>
                        <i class="fa-solid fa-star"></i>
                        <h5> $43.00 </h5>
                    </div>
                    </div>
                </SwiperSlide>
            </Swiper>
         </div>

      </section>

      <section className="discount" style={{margin: '80px 0'}}>
       <div className="row">
        <div className="col-8">
            <img src={plastic_restrict} />
            <div className="disc1">
                 <div className="details">
                 <span
                    style={{
                        backgroundColor: "#ff4e2d",
                        padding: "5px 15px",
                        fontSize: "20px",
                        borderRadius: '20px'
                    }}
                    >
                    {" "}
                    %15 {" "}
                    </span>

                    <h3 style={{fontSize: '30px', margin: '10px 0', fontWeight: '600'}}> Join To <span style={{color: '#ff4e2d'}}> #No_plastic  </span>  Campaign And Get a Discount </h3>
                    <p> Our comprehensive experience is the key to give our Clients best services. </p>
                    <button> JOIN NOW </button>
                 </div>
            </div>
        </div>
        <div className="col-4">
            <div className="disc2">
             <div className="details">
                <span style={{backgroundColor: '#22c157a1', color: 'white', borderRadius: '10px', padding: '3px 10px',fontSize: '20px', fontWeight: '500'}}> %30 </span>
                <p style={{margin: '10px 0', opacity: '0.6', fontSize: '20px'}}>  Save Up to Flate </p>
                <h3 style={{fontSize: '35px'}}>
                    Fresh Fruit
                </h3>
                <button> SHOP NOW </button>
             </div>
             </div>
        </div>
       </div>
      </section>

      <section className="best-deal my-5"> 
           <span style={{backgroundColor: '#22c157a1', borderRadius: '10px', fontWeight: '500', padding: '5px 12px', width: '20%', fontSize: '18px' }}> 100% Natural </span>
           <h1 className="my-5" style={{fontWeight: '400', fontSize: '48px'}}> Today's Best Deals </h1>
           <div className="row">
             <div className="col-6">
                  <div className="super-deal">
                    <img src={organic} />
                       <div className="details">
                          <span style={{backgroundColor: '#ff4e2d', borderRadius: '50%', padding: '10px', fontSize: '20px'}}> %30 </span>
                          <p style={{fontSize: '20px', opacity: '0.8', margin: '20px 0'}}> Save Upto 30% Flate </p>
                          <h3 style={{fontSize: '35px'}}> Super Deal </h3>
                          <button> SHOP NOW </button>
                       </div>
                     </div>
                </div>

                <div className="col-6"> 
                   <div className="row">
                     <div className="col-6">
                     <div className="card" >
                    <img src={pro6} className="card-img-top"/>
                    <div className="card-body">
                        <p> Fruits, Vegetables </p>
                        <h4 className="card-title"> Food name </h4>
                        <p className="card-text">
                        <i class="fa-solid fa-star"></i>
                        <i class="fa-solid fa-star"></i>
                        <i class="fa-solid fa-star"></i>
                        <i class="fa-solid fa-star"></i>
                        <i class="fa-solid fa-star"></i>
                        </p>
                        <h5> $43.00 </h5>
                    </div>
                    </div>
                     </div>
                     <div className="col-6">
                     <div className="card" >
                    <img src={pro4} className="card-img-top"/>
                    <div className="card-body">
                        <p> Fruits, Vegetables </p>
                        <h4 className="card-title"> Food name </h4>
                        <p className="card-text">
                        <i class="fa-solid fa-star"></i>
                        <i class="fa-solid fa-star"></i>
                        <i class="fa-solid fa-star"></i>
                        <i class="fa-solid fa-star"></i>
                        <i class="fa-solid fa-star"></i>
                        </p>
                        <h5> $43.00 </h5>
                    </div>
                    </div>
                     </div>
                     </div>
                </div>
           </div>
      </section>

      <section className="featured-product">
        <span style={{backgroundColor: '#22c157a1', borderRadius: '10px', padding: '5px 10px', fontWeight: '500'}}> From Our Shop  </span>
        <h1 style={{margin: '20px 0'}}> Featured Products </h1>

         <div className="product-detail">
            <Swiper
                slidesPerView={4}
                spaceBetween={30}
                navigation={true}
                freeMode={true}
                pagination={{
                clickable: true,
               
                }}
                modules={[FreeMode, Pagination,
                     Navigation, Scrollbar
                    ]}
                scrollbar={{ draggable: true }}
                className="mySwiper"
            >
                <SwiperSlide>
                <div className="card" >
                    <img src={pro1} className="card-img-top"/>
                    <div className="card-body">
                        <p> Fruits, Vegetables </p>
                        <h4 className="card-title"> Food name </h4>
                        <p className="card-text">
                        <i class="fa-solid fa-star"></i>
                        <i class="fa-solid fa-star"></i>
                        <i class="fa-solid fa-star"></i>
                        <i class="fa-solid fa-star"></i>
                        <i class="fa-solid fa-star"></i>
                        </p>
                        <h5> $43.00 </h5>
                    </div>
                    </div>
                </SwiperSlide>
                <SwiperSlide>
                <div className="card" >
                    <img src={pro2} className="card-img-top"/>
                    <div className="card-body">
                        <p> Fruits, Vegetables </p>
                        <h4 className="card-title"> Food name </h4>
                        <p className="card-text">
                        <i class="fa-solid fa-star"></i>
                        <i class="fa-solid fa-star"></i>
                        <i class="fa-solid fa-star"></i>
                        <i class="fa-solid fa-star"></i>
                        <i class="fa-solid fa-star"></i>
                        </p>
                        <h5> $43.00 </h5>
                    </div>
                    </div>
                </SwiperSlide>
                <SwiperSlide>
                <div className="card" >
                    <img src={pro3} className="card-img-top"/>
                    <div className="card-body">
                        <p> Fruits, Vegetables </p>
                        <h4 className="card-title"> Food name </h4>
                        <p className="card-text">
                        <i class="fa-solid fa-star"></i>
                        <i class="fa-solid fa-star"></i>
                        <i class="fa-solid fa-star"></i>
                        <i class="fa-solid fa-star"></i>
                        <i class="fa-solid fa-star"></i>
                        </p>
                        <h5> $43.00 </h5>
                    </div>
                    </div>
                </SwiperSlide>
                <SwiperSlide>
                <div className="card" >
                    <img src={pro4} className="card-img-top"/>
                    <div className="card-body">
                        <p> Fruits, Vegetables </p>
                        <h4 className="card-title"> Food name </h4>
                        <p className="card-text">
                        <i class="fa-solid fa-star"></i>
                        <i class="fa-solid fa-star"></i>
                        <i class="fa-solid fa-star"></i>
                        <i class="fa-solid fa-star"></i>
                        <i class="fa-solid fa-star"></i>
                        </p>
                        <h5> $43.00 </h5>
                    </div>
                    </div>
                </SwiperSlide>
                <SwiperSlide>
                <div className="card" >
                    <img src={pro5} className="card-img-top"/>
                    <div className="card-body">
                        <p> Fruits, Vegetables </p>
                        <h4 className="card-title"> Food name </h4>
                        <p className="card-text">
                        <i class="fa-solid fa-star"></i>
                        <i class="fa-solid fa-star"></i>
                        <i class="fa-solid fa-star"></i>
                        <i class="fa-solid fa-star"></i>
                        <i class="fa-solid fa-star"></i>
                        </p>
                        <h5> $43.00 </h5>
                    </div>
                    </div>
                </SwiperSlide>
                <SwiperSlide>
                <div className="card" >
                        <img src={pro6} className="card-img-top"/>
                        <div className="card-body">
                        <p> Fruits, Vegetables </p>
                            <h4 className="card-title"> Food name </h4>
                            <p className="card-text">
                            <i class="fa-solid fa-star"></i>
                        <i class="fa-solid fa-star"></i>
                        <i class="fa-solid fa-star"></i>
                        <i class="fa-solid fa-star"></i>
                        <i class="fa-solid fa-star"></i>
                            </p>
                            <h5> $43.00 </h5>
                        </div>
                        </div>
                </SwiperSlide>
                <SwiperSlide>
                <div className="card" >
                    <img src={pro7} className="card-img-top"/>
                    <div className="card-body">
                        <p> Fruits, Vegetables </p>
                        <h4 className="card-title"> Food name </h4>
                        <p className="card-text">
                        <i class="fa-solid fa-star"></i>
                        <i class="fa-solid fa-star"></i>
                        <i class="fa-solid fa-star"></i>
                        <i class="fa-solid fa-star"></i>
                        <i class="fa-solid fa-star"></i>
                        </p>
                        <h5> $43.00 </h5>
                    </div>
                    </div>
                </SwiperSlide>
                <SwiperSlide>
                <div className="card" >
                    <img src={pro8} className="card-img-top"/>
                    <div className="card-body">
                        <p> Fruits, Vegetables </p>
                        <h4 className="card-title"> Food name </h4>
                        <p className="card-text"></p>
                        <i class="fa-solid fa-star"></i>
                        <i class="fa-solid fa-star"></i>
                        <i class="fa-solid fa-star"></i>
                        <i class="fa-solid fa-star"></i>
                        <i class="fa-solid fa-star"></i>
                        <h5> $43.00 </h5>
                    </div>
                    </div>
                </SwiperSlide>
            </Swiper>
         </div>

      </section>

      <section className="sale-organicjuice" style={{margin: '15% 0'}}>
        <div className="row">
            <div className="col-6">
                <div className="sale">
                    <img src={home_grown}/>
                     <div className="details">
                        <span style={{backgroundColor: '#22c157a1', padding: '5px 15px', fontSize: '18px', fontWeight: '500', borderRadius: '10px'}}> %50 </span>
                        <p style={{fontSize: '20px', margin: '10px 0', opacity: '0.6'}}>  All Fruit and vegetable </p>
                        <h3 style={{fontSize: '35px'}}> Sale 50% Off </h3>
                        <button> SHOP NOW </button>
                     </div>
                </div>
            </div>
            <div className="col-6">
                <div className="organic-juice">
                <img src={homemade}/>
                <div className="details">
                        <span style={{color: '#1a614f', fontSize: '30px', fontWeight: '500'}}> %50 </span>
                        <p style={{fontSize: '20px', margin: '10px 0', opacity: '0.7'}}> Sale 50% off </p>
                        <h3 style={{fontSize: '35px'}}> Organic Juice </h3>
                        <button> SHOP NOW </button>
                     </div>
                </div>
            </div>

        </div>
      </section>

      <section className="testimonial text-center my-5">
      <span style={{backgroundColor: '#22c157a1', borderRadius: '10px', fontWeight: '500', padding: '5px 12px', width: '20%', fontSize: '18px' }}> Testimonial </span>
      <h1 style={{margin: '15px 0', fontSize: '50px',fontWeight: '400'}}> Our Client Say </h1>

      <div className="client">

        
        <Swiper
        slidesPerView={3}
        spaceBetween={30}
        pagination={{
          clickable: true,
        }}
        modules={[Pagination]}
        className="mySwiper"
      >
        <SwiperSlide>
        <div className="client-detail shadow">
             <div className="client-profile">
                <img src={client1}/>
             </div>
             <p className="comment"> 
             A wonderful serenity has taken possession of entire soul, like these sweet mornings of spring which I enjoy with my whole heart. wonderful serenity has taken      </p>
 
             <h4> John Doe </h4>
             <p> Designer </p>
             <p>
              <i class="fa-solid fa-star"></i>
              <i class="fa-solid fa-star"></i>
                 <i class="fa-solid fa-star"></i>
                <i class="fa-solid fa-star"></i>
                 <i class="fa-solid fa-star"></i>
             </p>
        </div>
        </SwiperSlide>
        <SwiperSlide>
        <div className="client-detail shadow">
             <div className="client-profile">
                <img src={client2}/>
             </div>
             <p className="comment"> 
             A wonderful serenity has taken possession of entire soul, like these sweet mornings of spring which I enjoy with my whole heart. wonderful serenity has taken      </p>
 
             <h4> John Doe </h4>
             <p> Designer </p>
             <p>
              <i class="fa-solid fa-star"></i>
              <i class="fa-solid fa-star"></i>
                 <i class="fa-solid fa-star"></i>
                <i class="fa-solid fa-star"></i>
                 <i class="fa-solid fa-star"></i>
             </p>
        </div>
        </SwiperSlide>
        <SwiperSlide>
        <div className="client-detail shadow">
             <div className="client-profile">
                <img src={client3}/>
             </div>
             <p className="comment"> 
             A wonderful serenity has taken possession of entire soul, like these sweet mornings of spring which I enjoy with my whole heart. wonderful serenity has taken      </p>
 
             <h4> John Doe </h4>
             <p> Designer </p>
             <p>
              <i class="fa-solid fa-star"></i>
              <i class="fa-solid fa-star"></i>
                 <i class="fa-solid fa-star"></i>
                <i class="fa-solid fa-star"></i>
                 <i class="fa-solid fa-star"></i>
             </p>
        </div>
        </SwiperSlide>
        <SwiperSlide>
        <div className="client-detail shadow">
             <div className="client-profile">
                <img src={client4}/>
             </div>
             <p className="comment"> 
             A wonderful serenity has taken possession of entire soul, like these sweet mornings of spring which I enjoy with my whole heart. wonderful serenity has taken      </p>
 
             <h4> John Doe </h4>
             <p> Designer </p>
             <p>
              <i class="fa-solid fa-star"></i>
              <i class="fa-solid fa-star"></i>
                 <i class="fa-solid fa-star"></i>
                <i class="fa-solid fa-star"></i>
                 <i class="fa-solid fa-star"></i>
             </p>
        </div>
        </SwiperSlide>
        <SwiperSlide>
        <div className="client-detail shadow">
             <div className="client-profile">
                <img src={client5}/>
             </div>
             <p className="comment"> 
             A wonderful serenity has taken possession of entire soul, like these sweet mornings of spring which I enjoy with my whole heart. wonderful serenity has taken      </p>
 
             <h4> John Doe </h4>
             <p> Designer </p>
             <p>
              <i class="fa-solid fa-star"></i>
              <i class="fa-solid fa-star"></i>
                 <i class="fa-solid fa-star"></i>
                <i class="fa-solid fa-star"></i>
                 <i class="fa-solid fa-star"></i>
             </p>
        </div>
        </SwiperSlide>
        
      </Swiper>
      </div>

      </section>
    </div>
  );
}

export default Home;
