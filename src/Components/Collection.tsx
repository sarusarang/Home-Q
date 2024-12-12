import { Link } from "react-router-dom";
import BlurFade from "./ui/blur-fade"

export default function Collection() {

  
    return (



        <>

            <section className=" py-1 mx-auto max-w-[85rem] px-4 sm:px-">

                <BlurFade delay={0.5} duration={0.5} blur="10px" inView>

                    <div className="sm:p-0">

                        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">


                            {/* New Arrivals (larger image) */}
                            <div className="relative overflow-hidden rounded-lg md:col-span-2 row-span-2" data-aos="fade-up" data-aos-duration="600">
                                <Link to={'/'}>

                                    <img
                                        src="https://admin.oxygendigitalshop.com/pub/media/cache/1000x0/Oxygen_New%20Banner/1884%20x%201030-min_1663739827.webp"
                                        alt="New Arrivals"
                                        className="w-full h-full object-cover"
                                    />
                                    <div className="absolute inset-0 bg-black bg-opacity-10 hover:bg-opacity-20 flex items-end p-4">
                                        <div>

                                            <p className="text-white font-medium">Shop now</p>
                                        </div>
                                    </div>

                                </Link>
                            </div>

                            {/* Accessories */}
                            <div className="relative overflow-hidden rounded-lg" data-aos="fade-up" data-aos-duration="700">
                                <Link to={'/'}>
                                    <img
                                        src="https://admin.oxygendigitalshop.com/pub/media/cache/1000x0/grid_versatile/laptops-2/desktop_1_1622666318.webp"
                                        alt="Accessories"
                                        className="w-full h-full object-cover"
                                    />
                                    <div className="absolute inset-0 bg-black bg-opacity-10  hover:bg-opacity-20 flex items-end p-4">
                                        <div>

                                            <p className="text-white font-medium">Shop now</p>
                                        </div>
                                    </div>
                                </Link>
                            </div>

                            {/* Workspace */}
                            <div className="relative overflow-hidden rounded-lg" data-aos="fade-up" data-aos-duration="800">
                                <Link to={'/'}>
                                    <img
                                        src="https://admin.oxygendigitalshop.com/pub/media/cache/1000x0/grid_versatile/laptops-2/gaming-laptop_1622666318.webp"
                                        alt="Workspace"
                                        className="w-full h-full object-cover"
                                    />
                                    <div className="absolute inset-0 bg-black bg-opacity-10  hover:bg-opacity-20 flex items-end p-4">
                                        <div>

                                            <p className="text-white font-medium">Shop now</p>
                                        </div>
                                    </div>
                                </Link>
                            </div>


                        </div>


                    </div>



                </BlurFade>

            </section >





        </>





    )




}
