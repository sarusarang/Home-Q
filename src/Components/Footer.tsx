import { Link } from "react-router-dom"


export default function Footer() {




  const footerNavs = [
    {
      label: "Company",
      items: [
        {
          href: 'javascript:void()',
          name: 'Partners'
        },
        {
          href: 'javascript:void()',
          name: 'Blog'
        },
        {
          href: 'javascript:void()',
          name: 'Team'
        },
        {
          href: 'javascript:void()',
          name: 'Careers'
        },
      ],
    },
    {
      label: "Resources",
      items: [
        {
          href: 'javascript:void()',
          name: 'contact'
        },
        {
          href: 'javascript:void()',
          name: 'Support'
        },
        {
          href: 'javascript:void()',
          name: 'Docs'
        },
        {
          href: 'javascript:void()',
          name: 'Pricing'
        },
      ],
    },
    {
      label: "About",
      items: [
        {
          href: 'javascript:void()',
          name: 'Terms'
        },
        {
          href: 'javascript:void()',
          name: 'License'
        },
        {
          href: 'javascript:void()',
          name: 'Privacy'
        },
        {
          href: 'javascript:void()',
          name: 'About US'
        },
      ]
    }
  ]



  return (




    <>




      <footer className="text-gray-500 bg-white px-4 py-5 max-w-screen-xl mx-auto md:px-8">

        <div className="gap-6 justify-between md:flex">
          <div className="flex-1">
            <div className="max-w-xs">
              <img src="https://oxygendigitalshop.com/dist/logo-new-2023-pZE.jpg" className="w-32" />
              <p className="leading-relaxed mt-2 text-[15px]">
                Lorem Ipsum has been the industry's standard dummy text ever since the 1500s.
              </p>
            </div>


          </div>
          <div className="flex-1 mt-10 space-y-6 items-center justify-between sm:flex md:space-y-0 md:mt-0">
            {
              footerNavs.map((item, idx) => (
                <ul
                  className="space-y-4"
                  key={idx}
                >
                  <h4 className="text-gray-800 font-medium">
                    {item.label}
                  </h4>
                  {
                    item.items.map(((el, idx) => (
                      <li key={idx}>
                        <a
                          href={el.href}
                          className="hover:underline hover:text-indigo-600"

                        >
                          {el.name}
                        </a>
                      </li>
                    )))
                  }
                </ul>
              ))
            }
          </div>
        </div>



        <div className="mt-10 py-6 sm:pb-2 sm:py-10 border-t items-center justify-between sm:flex">

          <p className="text-gray-600 text-center">© 2024 Home Q All rights reserved.</p>

          <div className="flex sm:flex-row flex-col items-center gap-x-6 text-gray-400 mt-3 sm:mt-0">

            <Link to={'/termscondition'}>

              <p className="text-gray-600 font-medium hover:text-red-500">Terms & Conditions</p>

            </Link>

            {/* <p>|</p> */}

            <Link to={'/privacypolicy'}>

              <p className="text-gray-600 font-medium hover:text-red-500 mt-2 sm:mt-0">Privacy Policy</p>

            </Link>

            {/* <p>|</p> */}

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
