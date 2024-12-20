import { Link } from "react-router-dom";
import BlurFade from "./ui/blur-fade"
import styled from 'styled-components';

export default function Hero() {
    return (
        <>

            <div className="bg-white py-14 sm:py-10 container mx-auto max-w-[85rem] px-4 sm:px-4"  >

                <BlurFade delay={0.5} duration={0.5} blur="10px" inView>
                

                    <div className="sm:py-14 max-w-7xl overflow-hidden md:pl-8 border" data-aos="fade-up" data-aos-duration="600">

                        <div className="flex flex-col overflow-hidden bg-white sm:flex-row md:h-80">


                            <div className="flex w-full flex-col p-4 sm:w-1/2 sm:p-8 lg:w-3/5">
                                <h2 className="text-xl font-bold text-gray-900 md:text-2xl lg:text-4xl">The Ultimate Home Appliance Collection</h2>
                                <p className="mt-4 mb-8 max-w-md text-gray-500">Transform your home with cutting-edge appliances designed for convenience and style. From energy-efficient solutions to smart technology, our collection has everything to elevate your everyday life.</p>

                                <StyledWrapper>

                                    <Link to={'/filter'}>

                                        <button className="learn-more">
                                            <span className="circle" aria-hidden="true">
                                                <span className="icon arrow" />
                                            </span>
                                            <span className="button-text">Shop Now</span>
                                        </button>

                                    </Link>
                                </StyledWrapper>


                            </div>

                            <div className="order-first ml-auto h-48 w-full bg-gray-700 sm:order-none sm:h-auto sm:w-1/2 lg:w-2/5">
                                <img className="h-full w-full object-cover" src="https://www.shutterstock.com/image-illustration/3d-variety-home-appliances-concept-600nw-2048419898.jpg" loading="lazy" />
                            </div>


                        </div>

                    </div>




                    <div className="mx-auto my-8 max-w-screen-xl  border-gray-600 px-4 sm:py-20" data-aos="fade-up" data-aos-duration="600">

                        <h2 className="text-center text-4xl font-bold sm:text-5xl">Get our newest offer's</h2>
                        <p className="mt-5 text-center text-3xl font-light">Subscribe to our newsletter</p>


                        <div className="mx-auto mt-8 flex max-w-2xl flex-col border-gray-600 bg-white sm:flex-row sm:rounded-full sm:border">
                            <input className="m-2 h-12 rounded-full px-4 text-gray-500 ring ring-black sm:w-full sm:ring-0 focus:outline-none focus:ring" placeholder="Enter your email" type="email" name="email" />
                            <button className="shrink-0 m-2 rounded-full bg-red-600 px-8 py-3 font-medium text-white focus:bg-red-700 focus:outline-none hover:bg-red-700">Get Now</button>
                        </div>

                    </div>



                </BlurFade>
            </div>






        </>
    )
}


const StyledWrapper = styled.div`
  button {
   position: relative;
   display: inline-block;
   cursor: pointer;
   outline: none;
   border: 0;
   vertical-align: middle;
   text-decoration: none;
   background: transparent;
   padding: 0;
   font-size: inherit;
   font-family: inherit;
  }

  button.learn-more {
   width: 12rem;
   height: auto;
  }

  button.learn-more .circle {
   transition: all 0.45s cubic-bezier(0.65, 0, 0.076, 1);
   position: relative;
   display: block;
   margin: 0;
   width: 3rem;
   height: 3rem;
   background: #282936;
   border-radius: 1.625rem;
  }

  button.learn-more .circle .icon {
   transition: all 0.45s cubic-bezier(0.65, 0, 0.076, 1);
   position: absolute;
   top: 0;
   bottom: 0;
   margin: auto;
   background: #fff;
  }

  button.learn-more .circle .icon.arrow {
   transition: all 0.45s cubic-bezier(0.65, 0, 0.076, 1);
   left: 0.625rem;
   width: 1.125rem;
   height: 0.125rem;
   background: none;
  }

  button.learn-more .circle .icon.arrow::before {
   position: absolute;
   content: "";
   top: -0.29rem;
   right: 0.0625rem;
   width: 0.625rem;
   height: 0.625rem;
   border-top: 0.125rem solid #fff;
   border-right: 0.125rem solid #fff;
   transform: rotate(45deg);
  }

  button.learn-more .button-text {
   transition: all 0.45s cubic-bezier(0.65, 0, 0.076, 1);
   position: absolute;
   top: 0;
   left: 0;
   right: 0;
   bottom: 0;
   padding: 0.75rem 0;
   margin: 0 0 0 1.85rem;
   color: #282936;
   font-weight: 700;
   line-height: 1.6;
   text-align: center;
   text-transform: uppercase;
  }

  button:hover .circle {
   width: 100%;
  }

  button:hover .circle .icon.arrow {
   background: #fff;
   transform: translate(1rem, 0);
  }

  button:hover .button-text {
   color: #fff;
  }`;