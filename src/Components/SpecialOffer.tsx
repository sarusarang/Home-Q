import Carousel from "react-multi-carousel"
import "react-multi-carousel/lib/styles.css"
import BlurFade from "./ui/blur-fade"
import { ShoppingCart } from "lucide-react"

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

                            <div key={product.id} className="group relative max-w-90 sm:me-7 border p-3 hover:shadow-lg">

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
                                                <span aria-hidden="true" className="absolute inset-0" />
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

                                        <button type="button" className="bg-black text-white font-medium w-full p-1 flex justify-center items-center cursor-pointer">Add to Cart <ShoppingCart size={16} className="ms-2" /></button>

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
