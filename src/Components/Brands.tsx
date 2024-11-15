import Marquee from "./ui/marquee"
import BlurFade from "./ui/blur-fade"

export default function Brands() {



    const Brand = [


        { logo: "https://fullforms.com/images/image/IFB_743.png" },
        { logo: "https://upload.wikimedia.org/wikipedia/commons/thumb/9/95/Whirlpool_Corporation_Logo_%28as_of_2017%29.svg/1200px-Whirlpool_Corporation_Logo_%28as_of_2017%29.svg.png" },
        { logo: "https://upload.wikimedia.org/wikipedia/commons/thumb/2/24/Samsung_Logo.svg/1024px-Samsung_Logo.svg.png" },
        { logo: "https://upload.wikimedia.org/wikipedia/commons/thumb/b/b8/Lenovo_logo_2015.svg/1200px-Lenovo_logo_2015.svg.png" },
        { logo: "https://upload.wikimedia.org/wikipedia/commons/thumb/8/8e/Panasonic_logo_%28Blue%29.svg/2560px-Panasonic_logo_%28Blue%29.svg.png" },
        { logo: "https://upload.wikimedia.org/wikipedia/commons/thumb/8/82/Dell_Logo.png/799px-Dell_Logo.png" },
        { logo: "https://i.pinimg.com/originals/3e/ee/99/3eee993678fd25954ec9399ab97efe19.png" },
      
        { logo: "https://upload.wikimedia.org/wikipedia/commons/thumb/4/45/Motorola-logo-black-and-white.png/640px-Motorola-logo-black-and-white.png" },

        

    ]



    return (



        <>



            <section className="mx-auto max-w-7xl px-4 sm:px-4 py-20" data-aos="fade-up" data-aos-duration="600">

                <BlurFade delay={0.5} duration={0.5} blur="10px" inView>

                    <h2 className="text-4xl text-center font-bold tracking-tight text-gray-900 mb-8" data-aos="fade-up" data-aos-duration="600">OUR BRANDS</h2>

                    <div className="relative flex h-[70px] w-full" data-aos="fade-up" data-aos-duration="1000">

                        <Marquee pauseOnHover className="[--duration:20s]">

                            {Brand.map((item, index) => (

                                <img key={index} src={item.logo} alt="logo" className="w-auto h-auto me-5" />


                            ))}

                        </Marquee>

                        <div className="pointer-events-none absolute inset-y-0 left-0 w-1/3 bg-gradient-to-r from-white dark:from-background"></div>
                        <div className="pointer-events-none absolute inset-y-0 right-0 w-1/3 bg-gradient-to-l from-white dark:from-background"></div>

                    </div>


                </BlurFade>

            </section>







        </>



    )
}
