import { Link } from "react-router-dom"


export default function Footer() {




  const footerNavs = [
    {
      label: "Links",
      items: [
        {
          href: 'javascript:void()',
          name: 'Home'
        },
        {
          href: '/aboutus',
          name: 'About Us'
        },
        {
          href: '/contactus',
          name: 'Contact Us'
        },
        {
          href: 'javascript:void()',
          name: 'Careers'
        },
      ],
    },


  ]



  return (




    <>




      <footer className="text-gray-500 bg-white px-4 py-5 max-w-screen-xl mx-auto md:px-8 border-t sm:border-t-0">


        {/* Footer links */}
        <div className="gap-6 justify-between md:flex">

          <div className="grid sm:grid-cols-3 grid-cols-1  mt-10  md:mt-0">


            {
              footerNavs.map((item, idx) => (

                <ul
                  className="space-y-3"
                  key={idx}
                >
                  <h4 className="text-gray-800 font-bold">
                    {item.label}
                  </h4>
                  {
                    item.items.map(((el, idx) => (
                      <li key={idx}>
                        <Link
                          to={el.href}
                          className="hover:underline hover:text-indigo-600"

                        >
                          {el.name}
                        </Link>
                      </li>
                    )))
                  }
                </ul>
              ))
            }


            <div className="w-full mt-10 mb-10 sm:mt-0 sm:mb-0">

              <div className="w-max-2xl">

                <h4 className="text-gray-800 font-bold">Address</h4>

                <p className="text-sm font-medium py-1">HOMQ DIGITAL ELECTRONICS & HOME APPLIANCES LLP</p>

                <p className="text-sm font-medium pb-2 leading-6">13/110,13/111, THUMBAYIL BUILDING, VELIPRAM,
                  RAMANATTUKARA, Kozhikode, Kerala, 673633</p>

                <a className="font-medium hover:text-green-600 pb-5" target="_blank" href="https://wa.me/+919846131500?text=Hi%20Homq"><i className="fa-brands fa-whatsapp fa-lg me-2"></i> +91 9846131500</a> <br />

                <a target="_blank" href="mailto:info@homq.in" className="font-medium hover:text-green-600"><i className="fa-regular fa-envelope fa-lg me-2"></i> info@homq.in</a>

              </div>


            </div>



            <div>

              <iframe className="sm:w-full w-80" src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3542.0910044346233!2d75.8609523!3d11.1774186!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3ba651864263eb8f%3A0xf07e9d1be5bd5b!2sHomq%20digital%20electronics%20%26%20home%20appliance!5e1!3m2!1sen!2sin!4v1733828357595!5m2!1sen!2sin" width="400" height="200" loading="lazy" ></iframe>

            </div>


          </div>

        </div>


        {/* Copyright */}
        <div className="mt-10 py-6 sm:pb-2 sm:py-10 border-t">



          <div className="flex flex-col items-center space-y-2">

            {/* Socail Icons */}
            <div className="text-center">

              <h4 className="text-gray-800 font-bold text-xl">Follow Us</h4>

              <div className="p-2 space-x-4">

                <a href=""><i className="fa-brands fa-facebook fa-xl"></i></a>

                <a href=""><i className="fa-brands fa-instagram fa-xl"></i></a>

                <a href=""><i className="fa-brands fa-x-twitter fa-xl"></i></a>

                <a href=""><i className="fa-brands fa-linkedin fa-xl"></i></a>

                <a href=""><i className="fa-brands fa-youtube fa-xl"></i></a>

                <a href=""><i className="fa-brands fa-pinterest fa-xl"></i></a>

              </div>



            </div>


            <p className="text-gray-600 text-center">© 2024 Home Q All rights reserved.</p>
            

            <div className="flex sm:flex-row flex-col  items-center gap-x-6 text-gray-400 mt-3 sm:mt-0">

              <Link to={'/termsconditions'}>

                <p className="text-gray-600 font-medium hover:text-red-500">Terms & Conditions</p>

                

              </Link>

              <span className="sm:block hidden">|</span>


              <Link to={'/privacypolicy'}>

                <p className="text-gray-600 font-medium hover:text-red-500 mt-2 sm:mt-0">Privacy Policy</p>

              </Link>

              <span className="sm:block hidden">|</span>

              <Link to={'/refundpolicy'}>

                <p className="text-gray-600 font-medium hover:text-red-500 mt-2 sm:mt-0">Refund Policy</p>

              </Link>

            </div>


            <div className="sm:max-w-44 w-full flex justify-center">

              <a href="https://exmedia.in" target="_blank">

                <p className="text-gray-600 font-semibold hover:text-pink-700 sm:mt-0  text-center sm:text-start ">Powerd By Ex-Media</p>

              </a>

            </div>


          </div>

        </div>



        <style>{`
                .svg-icon path,
                .svg-icon polygon,
                .svg-icon rect {
                    fill: currentColor;
                }
            `}</style>



      </footer>



    </>


  )





}
