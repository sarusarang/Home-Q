import Carousel from "react-multi-carousel"
import "react-multi-carousel/lib/styles.css"


export default function HomeSlider() {

    // Slider Responsive
    const responsive = {

        superLargeDesktop: {
            // the naming can be any, depends on you.
            breakpoint: { max: 4000, min: 3000 },
            items: 1
        },
        desktop: {
            breakpoint: { max: 3000, min: 1024 },
            items: 1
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


    return (



        <>

            <section className=" w-full">

                <Carousel customTransition="transform 300ms ease-in-out" transitionDuration={800} infinite={true} autoPlay={true} arrows={false} removeArrowOnDeviceType={["tablet", "mobile"]} responsive={responsive} className="w-full" data-aos="fade-up" data-aos-duration="600">

                    <div>

                        <img src="https://admin.oxygendigitalshop.com/pub/media//2024/october/sam%20web.jpeg" className="w-auto h-auto" alt="slider" loading="lazy" />

                    </div>


                    <div>

                        <img src="https://admin.oxygendigitalshop.com/pub/media//2024/NOVEMBER/MAC%20WEB.jpg" className="w-auto h-auto" alt="slider" loading="lazy" />

                    </div>


                    <div>

                        <img src="https://admin.oxygendigitalshop.com/pub/media//2024/october/lg%20web.jpeg" className="w-auto h-auto" alt="slider" loading="lazy" />

                    </div>

                </Carousel>

            </section>








        </>






    )




}
