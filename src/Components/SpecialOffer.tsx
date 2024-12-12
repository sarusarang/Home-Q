import Carousel from "react-multi-carousel"
import "react-multi-carousel/lib/styles.css"
import BlurFade from "./ui/blur-fade"
import styled from 'styled-components';

export default function SpecialOffer() {




    // Slider Responsive
    const responsive = {

        superLargeDesktop: {
            // the naming can be any, depends on you.
            breakpoint: { max: 4000, min: 3000 },
            items: 4
        },
        desktop: {
            breakpoint: { max: 3000, min: 1024 },
            items: 4
        },
        tablet: {
            breakpoint: { max: 1024, min: 464 },
            items: 1
        },
        mobile: {
            breakpoint: { max: 464, min: 0 },
            items: 1
        }
    }

    const products = [
        {
            id: 1,
            name: 'Oxview LED TV Ox32hdsgtvb1sw 32" HD smart Google LED TV with 2-year warranty',
            href: '#',
            imageSrc: 'https://admin.oxygendigitalshop.com/pub/media//catalog/product/w/e/web_banners-04_2_3.jpg',
            imageAlt: "Front of men's Basic Tee in black.",
            price: '35,000',
            color: 'Black',
        },

        {
            id: 1,
            name: 'Oxview LED TV Ox32hdsgtvb1sw 32" HD smart Google LED TV with 2-year warranty',
            href: '#',
            imageSrc: 'https://admin.oxygendigitalshop.com/pub/media//catalog/product/w/e/web_banners-04_2_3.jpg',
            imageAlt: "Front of men's Basic Tee in black.",
            price: '35,000',
            color: 'Black',
        },


        {
            id: 1,
            name: 'Oxview LED TV Ox32hdsgtvb1sw 32" HD smart Google LED TV with 2-year warranty',
            href: '#',
            imageSrc: 'https://admin.oxygendigitalshop.com/pub/media//catalog/product/w/e/web_banners-04_2_3.jpg',
            imageAlt: "Front of men's Basic Tee in black.",
            price: '35,000',
            color: 'Black',
        },



        {
            id: 1,
            name: 'Oxview LED TV Ox32hdsgtvb1sw 32" HD smart Google LED TV with 2-year warranty',
            href: '#',
            imageSrc: 'https://admin.oxygendigitalshop.com/pub/media//catalog/product/w/e/web_banners-04_2_3.jpg',
            imageAlt: "Front of men's Basic Tee in black.",
            price: '35,000',
            color: 'Black',
        },


        {
            id: 1,
            name: 'Oxview LED TV Ox32hdsgtvb1sw 32" HD smart Google LED TV with 2-year warranty',
            href: '#',
            imageSrc: 'https://admin.oxygendigitalshop.com/pub/media//catalog/product/w/e/web_banners-04_2_3.jpg',
            imageAlt: "Front of men's Basic Tee in black.",
            price: '35,000',
            color: 'Black',
        },


    ]



    return (




        <>

            <section className="mx-auto max-w-[85rem] px-4 sm:px-4 pt-16 pb-4 border-t" data-aos="fade-up" data-aos-duration="600">

                <BlurFade delay={0.5} duration={0.5} blur="10px" inView>

                    <h2 className="sm:text-4xl text-3xl text-center font-bold tracking-tight text-gray-900">⚡SPECIAL OFFERS⚡</h2>

                    <Carousel infinite={true} autoPlay={true} removeArrowOnDeviceType={["tablet", "mobile"]} responsive={responsive} className="w-full py-10" data-aos="fade-up" data-aos-duration="600">

                        {products.map((product) => (

                            <div key={product.id} className="group relative max-w-90 sm:me-7 border p-3 hover:shadow-lg cursor-pointer">

                                <div className="relative aspect-h-1 aspect-w-1 w-full overflow-hidden rounded-md bg-white lg:aspect-none group-hover:opacity-75 lg:h-[15rem]">

                                    <div className="relative">
                                        <div className="absolute top-2 left-2 bg-red-600 text-white text-xs font-bold w-12 h-12 rounded-full flex items-center justify-center text-center">
                                            66% OFF
                                        </div>
                                    </div>


                                    {/* Image */}
                                    <img
                                        alt={product.imageAlt}
                                        src={product.imageSrc}
                                        className="w-auto h-auto"
                                    />
                                </div>



                                <div className="mt-4 flex flex-col justify-between">

                                    <div>
                                        <h3 className="text-sm text-gray-700 text-center">
                                            <a href={product.href}>
                                               
                                                {product.name}
                                            </a>
                                        </h3>
                                        {/* <p className="mt-1 text-sm text-gray-500">{product.color}</p> */}
                                    </div>


                                    <div className="flex items-center justify-center p-2">

                                        <p className="text-xl font-medium text-gray-900 text-center me-3">₹{product.price}</p>
                                        <p className="text-sm font-medium text-gray-400  text-center  line-through">₹{product.price}</p>

                                    </div>

                                    <div className="w-full flex items-center justify-center">

                                        <StyledWrapper>
                                            <button className="cartBtn">
                                                <svg className="cart" fill="white" viewBox="0 0 576 512" height="1em" xmlns="http://www.w3.org/2000/svg"><path d="M0 24C0 10.7 10.7 0 24 0H69.5c22 0 41.5 12.8 50.6 32h411c26.3 0 45.5 25 38.6 50.4l-41 152.3c-8.5 31.4-37 53.3-69.5 53.3H170.7l5.4 28.5c2.2 11.3 12.1 19.5 23.6 19.5H488c13.3 0 24 10.7 24 24s-10.7 24-24 24H199.7c-34.6 0-64.3-24.6-70.7-58.5L77.4 54.5c-.7-3.8-4-6.5-7.9-6.5H24C10.7 48 0 37.3 0 24zM128 464a48 48 0 1 1 96 0 48 48 0 1 1 -96 0zm336-48a48 48 0 1 1 0 96 48 48 0 1 1 0-96z" /></svg>
                                                ADD TO CART
                                                <svg xmlns="http://www.w3.org/2000/svg" height="1em" viewBox="0 0 640 512" className="product"><path d="M211.8 0c7.8 0 14.3 5.7 16.7 13.2C240.8 51.9 277.1 80 320 80s79.2-28.1 91.5-66.8C413.9 5.7 420.4 0 428.2 0h12.6c22.5 0 44.2 7.9 61.5 22.3L628.5 127.4c6.6 5.5 10.7 13.5 11.4 22.1s-2.1 17.1-7.8 23.6l-56 64c-11.4 13.1-31.2 14.6-44.6 3.5L480 197.7V448c0 35.3-28.7 64-64 64H224c-35.3 0-64-28.7-64-64V197.7l-51.5 42.9c-13.3 11.1-33.1 9.6-44.6-3.5l-56-64c-5.7-6.5-8.5-15-7.8-23.6s4.8-16.6 11.4-22.1L137.7 22.3C155 7.9 176.7 0 199.2 0h12.6z" /></svg>
                                            </button>
                                        </StyledWrapper>

                                    </div>


                                </div>


                            </div>

                        ))}

                    </Carousel>

                </BlurFade>

            </section>







        </>







    )







}


const StyledWrapper = styled.div`
  .cartBtn {
    width: 195px;
    height: 43px;
    border: none;
    border-radius: 0px;
    display: flex;
    align-items: center;
    justify-content: center;
    gap: 7px;
    color: white;
    font-weight: 500;
    position: relative;
    background-color: rgb(29, 29, 29);
    box-shadow: 0 20px 30px -7px rgba(27, 27, 27, 0.219);
    transition: all 0.3s ease-in-out;
    cursor: pointer;
    overflow: hidden;
  }

  .cart {
    z-index: 2;
  }

  .cartBtn:active {
    transform: scale(0.96);
  }

  .product {
    position: absolute;
    width: 12px;
    border-radius: 3px;
    content: "";
    left: 23px;
    bottom: 23px;
    opacity: 0;
    z-index: 1;
    fill: rgb(211, 211, 211);
  }

  .cartBtn:hover .product {
    animation: slide-in-top 1.2s cubic-bezier(0.250, 0.460, 0.450, 0.940) both;
  }

  @keyframes slide-in-top {
    0% {
      transform: translateY(-30px);
      opacity: 1;
    }

    100% {
      transform: translateY(0) rotate(-90deg);
      opacity: 1;
    }
  }

  .cartBtn:hover .cart {
    animation: slide-in-left 1s cubic-bezier(0.250, 0.460, 0.450, 0.940) both;
  }

  @keyframes slide-in-left {
    0% {
      transform: translateX(-10px);
      opacity: 0;
    }

    100% {
      transform: translateX(0);
      opacity: 1;
    }
  }`;