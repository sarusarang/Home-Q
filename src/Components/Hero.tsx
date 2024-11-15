import BlurFade from "./ui/blur-fade"

export default function Hero() {
    return (
        <>

            <div className="bg-white py-14 sm:py-10 container mx-auto max-w-[85rem] px-4 sm:px-4"  >

                <BlurFade delay={0.5} duration={0.5} blur="10px" inView>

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
                    </div>

                </BlurFade>
            </div>






        </>
    )
}
