import { Link } from "react-router-dom";


export default function NotFound() {
    return (



        <>



            <main className="h-full w-full pb-20 ">

                <div className="boxShadow px-10 w-full lg:min-h-[1000px] py-16 flex flex-col"
                    style={{
                        background: "url('https://i.ibb.co/02DvRcV/404.jpg')", backgroundSize: "cover"
                    }}>

                    <h1 className="text-[2rem] sm:text-[3rem] font-[600] mt-52 text-white w-full lg:w-[50%]">Go Home , You’re
                        Lost!</h1>

                    <Link to={'/'} className="py-3 px-8 w-max rounded-full bg-[#4ec46f] hover:bg-[#92E3A9] text-white mt-5">
                        BACK TO HOME
                       
                    </Link>
                </div>

            </main >



        </>


    )
}
