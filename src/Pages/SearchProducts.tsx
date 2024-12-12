import { useEffect, useState } from "react";
import { IoIosSearch } from "react-icons/io";
import { GoLinkExternal } from "react-icons/go";

export default function SearchProducts() {


    const productsData = [
        {
            id: 1,
            name: "Apple iPhone 14 Pro, LTPO Super Retina XDR OLED 6.1",
            image: "https://i.ibb.co/d4jgmFW/01.png",
            productLink: ""
        },
        {
            id: 2,
            name: "Mobile Phone Nokia 8210, Dual SIM, 4G",
            image: "https://i.ibb.co/fCpcnhM/02.png",
            productLink: ""
        },
        {
            id: 3,
            name: "SONY SRSXV900, Wireless Party Speaker, MEGA BASS",
            image: "https://i.ibb.co/2dYkwd3/03-1.png",
            productLink: ""
        },
        {
            id: 4,
            name: "Headphones, Noise cancelling, Bluetooth 5.0",
            image: "https://i.ibb.co/f8xPk0G/04-1.png",
            productLink: ""
        },
        {
            id: 5,
            name: "D-SLR Canon EOS R10, 4k, DIGIC X, RF-S 18-45mm",
            image: "https://i.ibb.co/dg7FmKY/05-1.png",
            productLink: ""
        },
    ]


    const [filteredData, setFilteredData] = useState(productsData)
    const [inputText, setInputText] = useState("")
    const [inputFocus, setInputFocus] = useState(true)



    useEffect(() => {

        const filtered = productsData?.filter((product) => {
            if (inputText === "") {
                return productsData
            } else {
                return product?.name.toLowerCase().includes(inputText.toLowerCase())
            }
        })

        setFilteredData(filtered)

    }, [inputText]);


    function truncate(text: any, maxLength: any, ellipsis = "...") {
        if (text?.length <= maxLength) {
            return text;
        }
        return text?.slice(0, maxLength - ellipsis?.length) + ellipsis;
    }



    return (


        <>

            <main className="flex flex-col items-center justify-center pb-48 pt-8 p-3">

                <h4 className="text-3xl sm:text-4xl font-bold text-gray-700 pb-5 italic">Search Your Product <i className="fa-solid fa-magnifying-glass fa-bounce"></i></h4>

                <div className="relative w-full sm:w-[80%] product_search_input">

                    <input
                        className="px-4 py-2 border border-border rounded-md w-full pl-[40px] outline-none focus:border-primary"
                        placeholder="Search..." onChange={(e) => setInputText(e.target.value)}
                        onClick={() => setInputFocus(true)} />
                    <IoIosSearch className="absolute top-[9px] left-2 text-[1.5rem] text-[#adadad]" />

                    <div
                        className={`${inputFocus ? "opacity-100 h-auto translate-y-0 mt-2" : "translate-y-[-10px] opacity-0 h-0"} product_search_bar bg-white boxShadow w-full transition-all duration-500 overflow-hidden flex flex-col rounded-md`}>

                        {
                            filteredData?.map((product) => (

                                <div key={product?.id}
                                    className="flex items-center justify-between w-full px-6 py-4 hover:bg-gray-50 cursor-pointer rounded-md">
                                    <div className="flex items-center gap-[10px]">
                                        <img src={product?.image}
                                            alt="product/image"
                                            loading="lazy"
                                            className="w-[30px] h-[30px] object-cover" />
                                        <h1 className="text-[0.9rem] sm:text-[1.1rem] text-gray-700 font-[400]">{truncate(product?.name, 60)}</h1>
                                    </div>

                                    <GoLinkExternal className="text-[1.3rem] text-gray-400" />

                                </div>

                            ))
                        }

                        {
                            !filteredData?.length && (

                                <p className="text-[0.9rem] py-3 text-[#a0a0a0] text-center">No search matched!</p>


                            )
                        }

                    </div>

                </div>


            </main>



        </>


    )
}
