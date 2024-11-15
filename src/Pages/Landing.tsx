import HomeSlider from "@/Components/HomeSlider"
import Collection from "@/Components/Collection"
import SpecialOffer from "@/Components/SpecialOffer"
import Brands from "@/Components/Brands"
import TrendingProducts from "@/Components/TrendingProducts"
import Hero from "@/Components/Hero"

export default function Landing() {


    return (
        <>


            <section className="w-full">

                <div>

                    <HomeSlider />

                </div>


                <div>

                    <SpecialOffer />

                </div>


                <div>

                    <Collection />

                </div>

                <div>

                    <Brands />

                </div>


                <div>

                    <TrendingProducts />

                </div>

                <div>

                    <Hero />

                </div>



            </section>





        </>
    )



}
