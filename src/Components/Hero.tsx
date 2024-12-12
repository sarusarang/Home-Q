import BlurFade from "./ui/blur-fade"
import styled from 'styled-components';

export default function Hero() {
    return (
        <>

            <div className="bg-white py-14 sm:py-10 container mx-auto max-w-[85rem] px-4 sm:px-4"  >

                <BlurFade delay={0.5} duration={0.5} blur="10px" inView>
                    {/* 
                    <div className="mx-auto max-w-2xl px-0 lg:max-w-7xl lg:px-8">

                        <h2 className="text-center text-base/7 font-semibold text-indigo-600">Upgrade faster</h2>
                        <p className="mx-auto mt-2 max-w-lg text-balance text-center text-4xl font-semibold tracking-tight text-gray-950 sm:text-5xl">
                            Everything You Need to Elevate Your Home
                        </p>

                        <div className="mt-10 grid gap-4 sm:mt-16 lg:grid-cols-3 lg:grid-rows-2">
                            <div className="relative lg:row-span-2" data-aos="fade-up" data-aos-duration="600">
                                <div className="absolute inset-px rounded-lg bg-white lg:rounded-l-[2rem]"></div>
                                <div className="relative flex h-full flex-col overflow-hidden rounded-[calc(theme(borderRadius.lg)+1px)] lg:rounded-l-[calc(2rem+1px)]">
                                    <div className="px-8 pb-3 pt-8 sm:px-10 sm:pb-0 sm:pt-10">
                                        <p className="mt-2 text-lg font-medium tracking-tight text-gray-950 max-lg:text-center">
                                            Home Appliances Built for Modern Living
                                        </p>
                                        <p className="mt-2 max-w-lg text-sm/6 text-gray-600 max-lg:text-center">
                                            Anim aute id magna aliqua ad ad non deserunt sunt. Qui irure qui lorem cupidatat commodo.
                                        </p>
                                    </div>
                                    <div className="relative min-h-[30rem] w-full grow [container-type:inline-size] max-lg:mx-auto max-lg:max-w-sm">
                                        <div className="absolute inset-x-10 bottom-0 top-10 overflow-hidden rounded-t-[12cqw] ">
                                            <img
                                                className="size-full object-cover object-top"
                                                src="https://homeq3.netlify.app/hero21.jpg"
                                                loading="lazy"
                                                alt="image"
                                            />
                                        </div>
                                    </div>
                                </div>
                                <div className="pointer-events-none absolute inset-px rounded-lg shadow ring-1 ring-black/5 lg:rounded-l-[2rem]"></div>
                            </div>
                            <div className="relative max-lg:row-start-1" data-aos="fade-up" data-aos-duration="700">
                                <div className="absolute inset-px rounded-lg bg-white max-lg:rounded-t-[2rem]"></div>
                                <div className="relative flex h-full flex-col overflow-hidden rounded-[calc(theme(borderRadius.lg)+1px)] max-lg:rounded-t-[calc(2rem+1px)]">
                                    <div className="px-8 pt-8 sm:px-10 sm:pt-10">
                                        <p className="mt-2 text-lg font-medium tracking-tight text-gray-950 max-lg:text-center">Customer Response</p>
                                        <p className="mt-2 max-w-lg text-sm/6 text-gray-600 max-lg:text-center">
                                            Lorem ipsum, dolor sit amet consectetur adipisicing elit maiores impedit.
                                        </p>
                                    </div>
                                    <div className="flex flex-1 items-center justify-center px-8 max-lg:pb-12 max-lg:pt-10 sm:px-10 lg:pb-2">
                                        <img
                                            className="w-full max-lg:max-w-xs"
                                            src="https://homeq3.netlify.app/customer.jpg"
                                            alt="img"
                                            loading="lazy"
                                        />
                                    </div>
                                </div>
                                <div className="pointer-events-none absolute inset-px rounded-lg shadow ring-1 ring-black/5 max-lg:rounded-t-[2rem]"></div>
                            </div>
                            <div className="relative max-lg:row-start-3 lg:col-start-2 lg:row-start-2" data-aos="fade-up" data-aos-duration="800">
                                <div className="absolute inset-px rounded-lg bg-white"></div>
                                <div className="relative flex h-full flex-col overflow-hidden rounded-[calc(theme(borderRadius.lg)+1px)]">
                                    <div className="px-8 pt-8 sm:px-10 sm:pt-10">
                                        <p className="mt-2 text-lg font-medium tracking-tight text-gray-950 max-lg:text-center">Our Guarantee</p>
                                        <p className="mt-2 max-w-lg text-sm/6 text-gray-600 max-lg:text-center">
                                            Morbi viverra dui mi arcu sed. Tellus semper adipiscing suspendisse semper morbi.
                                        </p>
                                    </div>
                                    <div className="flex flex-1 justify-center items-center [container-type:inline-size] max-lg:py-6 lg:pb-2">
                                        <img
                                            className="h-[min(152px,40cqw)] object-cover object-center"
                                            src="https://homeq3.netlify.app/guarantee.svg"
                                            alt="img"
                                            loading="lazy"
                                        />
                                    </div>
                                </div>
                                <div className="pointer-events-none absolute inset-px rounded-lg shadow ring-1 ring-black/5"></div>
                            </div>
                            <div className="relative lg:row-span-2" data-aos="fade-up" data-aos-duration="900">
                                <div className="absolute inset-px rounded-lg bg-white max-lg:rounded-b-[2rem] lg:rounded-r-[2rem]"></div>
                                <div className="relative flex h-full flex-col overflow-hidden rounded-[calc(theme(borderRadius.lg)+1px)] max-lg:rounded-b-[calc(2rem+1px)] lg:rounded-r-[calc(2rem+1px)]">
                                    <div className="px-8 pb-3 pt-8 sm:px-10 sm:pb-0 sm:pt-10">
                                        <p className="mt-2 text-lg font-medium tracking-tight text-gray-950 max-lg:text-center">
                                            Powerful Appliances for Every Home
                                        </p>
                                        <p className="mt-2 max-w-lg text-sm/6 text-gray-600 max-lg:text-center">
                                            Sit quis amet rutrum tellus ullamcorper ultricies libero dolor eget sem sodales gravida.
                                        </p>
                                    </div>
                                    <div className="relative min-h-[30rem] w-full grow [container-type:inline-size] max-lg:mx-auto max-lg:max-w-sm">
                                        <div className="absolute inset-x-10 bottom-0 top-10 overflow-hidden rounded-t-[12cqw] ">
                                            <img
                                                className="size-full object-cover object-top"
                                                src="https://homeq3.netlify.app/power.jpg"
                                                loading="lazy"
                                                alt="img"
                                            />
                                        </div>
                                    </div>
                                </div>
                                <div className="pointer-events-none absolute inset-px rounded-lg shadow ring-1 ring-black/5 max-lg:rounded-b-[2rem] lg:rounded-r-[2rem]"></div>
                            </div>
                        </div>
                    </div> */}



                    <div className="sm:py-14 max-w-7xl overflow-hidden md:pl-8 border" data-aos="fade-up" data-aos-duration="600">

                        <div className="flex flex-col overflow-hidden bg-white sm:flex-row md:h-80">


                            <div className="flex w-full flex-col p-4 sm:w-1/2 sm:p-8 lg:w-3/5">
                                <h2 className="text-xl font-bold text-gray-900 md:text-2xl lg:text-4xl">The Ultimate Home Appliance Collection</h2>
                                <p className="mt-4 mb-8 max-w-md text-gray-500">Transform your home with cutting-edge appliances designed for convenience and style. From energy-efficient solutions to smart technology, our collection has everything to elevate your everyday life.</p>

                                <StyledWrapper>
                                    <button className="learn-more">
                                        <span className="circle" aria-hidden="true">
                                            <span className="icon arrow" />
                                        </span>
                                        <span className="button-text">Shop Now</span>
                                    </button>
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