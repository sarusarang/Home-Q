import { useState } from 'react'
import Cart from '@/Pages/Cart'
import {
  Dialog,
  DialogPanel,
  Disclosure,
  DisclosureButton,
  DisclosurePanel,
  Popover,
  PopoverButton,
  PopoverGroup,
  PopoverPanel,
} from '@headlessui/react'
import {
  Bars3Icon,
  XMarkIcon,
} from '@heroicons/react/24/outline'
import { ChevronDownIcon } from '@heroicons/react/20/solid'
import { Search, ShoppingBasket, ShoppingCart, UserRound } from 'lucide-react'
import { Link } from 'react-router-dom'
import Filtertext from '@/Hooks/FilterText'




export default function Header() {


  // Mobile Nav Open and close state
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)


  // // Cart Open and Close State
  // const [open, setOpen] = useState(false)


  const {UpdateKey} = Filtertext()


  const products = [

    { name: 'New Arrivals', href: '/filter', icon: "https://static.vecteezy.com/system/resources/previews/019/902/241/non_2x/sticker-banner-template-with-new-arrival-design-new-arrival-red-sticker-icon-new-arrival-sticker-flat-vector.jpg" },
    { name: 'Laptops', href: '/filter', icon: "https://media.istockphoto.com/id/1485075537/vector/simple-computer-laptop-isolated-vector-illustration.jpg?s=612x612&w=0&k=20&c=arPfD6ixTwUr8LDXzAKf1FRYPjZSYkdLodenRzhm0dc=" },
    { name: 'Smart Watches', href: '/filter', icon: "https://media.istockphoto.com/id/474448312/vector/smart-watch-isolated-with-icons-on-white-background-vector-illustration.jpg?s=612x612&w=0&k=20&c=_DhvPUEedotC_iIuXCzAENUV_e3WSY4q8KE_weL0I2M=" },
    { name: 'Kitchen Appliances', href: '/filter', icon: "https://media.istockphoto.com/id/1403870044/vector/group-of-household-appliances-with-red-gift-ribbon-and-bow-refrigerator-microwave-tv-washing.jpg?s=612x612&w=0&k=20&c=FzrF-cHFx6oIpwYuT1PvGjCjhFTIUID4Nv8-_ZzhqYo=" },
    { name: 'WASHING MACHINE', href: '/filter', icon: "https://img.freepik.com/premium-vector/illustration-washing-machine-with-piece-bread-middle_895122-1501.jpg" },
    { name: 'Tv', href: '/filter', icon: "https://media.istockphoto.com/id/1395191574/photo/black-led-tv-television-screen-blank-isolated.jpg?s=612x612&w=0&k=20&c=ps14JZJh0ebkINcbQyHFsR1J5EC7ozkj_WO7Fh_9IOI=" },
    { name: 'Home Appliances', href: '/filter', icon: "https://media.istockphoto.com/id/1211554164/photo/3d-render-of-home-appliances-collection-set.jpg?s=612x612&w=0&k=20&c=blm3IyPyZo5ElWLOjI-hFMG-NrKQ0G76JpWGyNttF8s=" },
    { name: 'Mobiles', href: '/filter', icon: "https://www.bigcmobiles.com/media/catalog/product/cache/6f935541fc7266f00577560114fa3a98/s/t/starlight_1.jpg" },
    { name: 'Refrigerator', href: '/filter', icon: "https://media.istockphoto.com/id/842160124/photo/refrigerator-with-fruits-and-vegetables.jpg?s=612x612&w=0&k=20&c=j0W4TPOevBpp3mS6_X2FHV1uWVl3fcfdGAt2X3l8XzE=" },
    { name: 'AC', href: '/filter', icon: "https://www.hdbfs.com/sites/default/files/2022-04/Blog-Banner-Beat-The-Summer-Heat-With-The-Top-ACs-7_1.jpg" },
    { name: 'Tablets', href: '/filter', icon: "https://www.jiomart.com/images/product/original/492573487/lenovo-tab-k10-26-16-cm-10-3-inch-tablet-4-gb-ram-64-gb-abyss-blue-tb-x6c6x-digital-o492573487-p590910745-0-202111270119.jpeg?im=Resize=(420,420)" },
    { name: 'Printers & Scanners', href: '/filter', icon: "https://5.imimg.com/data5/SELLER/Default/2022/4/RP/ZN/OS/137370792/epson-workforce-wf-2830-all-in-one-wireless-color-printer-with-scanner-copier-and-fax.jpg" },

  ]


  return (


    <>

      <header className="bg-white">

        <nav aria-label="Global" className="mx-auto flex max-w-7xl items-center justify-between p-3 lg:px-8">


          <div className="flex lg:flex-1">


            <Link to={'/'} className="-m-1.5 p-1.5">
              <span className="sr-only">Your Company</span>
              <img
                alt="nav-logo"
                src="/homeqlogo.png"
                loading='lazy'
                className="sm:h-16 h-10 w-auto  sm:w-auto"
              />
            </Link>


          </div>


          <div className="flex lg:hidden">
            <button
              type="button"
              onClick={() => setMobileMenuOpen(true)}
              className="-m-2.5 inline-flex items-center justify-center rounded-md p-2.5 text-gray-700"
            >
              <span className="sr-only">Open main menu</span>
              <Bars3Icon aria-hidden="true" className="size-6" />
            </button>
          </div>


          <PopoverGroup className="hidden lg:flex lg:gap-x-12">


            <Link to={'/'} className="text-sm/6 font-semibold text-gray-900">
              Home
            </Link>

            <Popover className="relative">

              <PopoverButton className="flex items-center gap-x-1 text-sm/6 font-semibold text-gray-900 border-none">
                All Categories
                <ChevronDownIcon aria-hidden="true" className="size-5 flex-none text-gray-400" />
              </PopoverButton>

              <PopoverPanel
                transition
                className="absolute -left-[21rem] top-full z-30 mt-4 w-screen max-w-5xl overflow-hidden rounded-xl bg-white  shadow-lg   ring-gray-900/5 transition data-[closed]:translate-y-1 data-[closed]:opacity-0 data-[enter]:duration-200 data-[leave]:duration-150 data-[enter]:ease-out data-[leave]:ease-in"
              >
                <div className="p-4  grid grid-cols-4">

                  {products.map((item,index) => (

                    <div
                      key={index}
                      className="group relative flex items-center gap-x-6 rounded-lg p-4 text-sm/6 hover:bg-gray-50"

                    >

                      <div className='flex items-center justify-center gap-5'>

                        <div className="flex size-12 flex-none items-center justify-center  group-hover:bg-white">
                          <img loading='lazy' src={item.icon} className="size-12 text-gray-600 group-hover:text-indigo-600" />
                        </div>

                        <div className="flex-auto">
                          <Link to={item.href} onClick={()=>{UpdateKey(item.name)}}  className="block font-semibold text-gray-900">
                            {item.name}
                            <span className="absolute inset-0" />
                          </Link>

                        </div>

                      </div>

                    </div>

                  ))}


                </div>


              </PopoverPanel>

            </Popover>



            <Link to={'/aboutus'} className="text-sm/6 font-semibold text-gray-900">
              About Us
            </Link>

            <Link to={'/contactus'} className="text-sm/6 font-semibold text-gray-900">
              Contact Us
            </Link>


          </PopoverGroup>


          <div className="hidden lg:flex lg:flex-1 lg:justify-end items-center">

            <Link to={'/search'} className="text-sm/6 font-semibold text-gray-900 me-7">

              <Search size={22} />

            </Link>

            <Link to={'/'} className="relative text-sm/6 font-semibold text-gray-900 me-7" >
              <ShoppingCart size={22} />
              <span className="absolute -top-3 -right-3 bg-transparent text-black text-xs rounded-full w-5 h-5 flex items-center justify-center font-medium">
                {0} 
              </span>
            </Link>



            <Link to={'/'} className="text-sm/6 font-semibold text-gray-900 me-7">


              <ShoppingBasket size={22} />


            </Link>

            <Link to={'/'} className="text-sm/6 font-semibold text-gray-900">

              <UserRound size={22} />

            </Link>

          </div>


        </nav>


        {/* Mobile menu */}
        <Dialog open={mobileMenuOpen} onClose={setMobileMenuOpen} className="lg:hidden">
          <div className="fixed inset-0 z-10" />
          <DialogPanel className="fixed inset-y-0 right-0 z-10 w-full overflow-y-auto bg-white px-6 py-6 sm:max-w-sm sm:ring-1 sm:ring-gray-900/10">
            <div className="flex items-center justify-between">


              <Link to={'/'} className="-m-1.5 p-1.5">
                <span className="sr-only">Your Company</span>
                <img
                  alt="logo"
                  src="/homeqlogo.png"
                  loading='lazy'
                  className="h-8 w-auto"
                />
              </Link>


              <button
                type="button"
                onClick={() => setMobileMenuOpen(false)}
                className="-m-2.5 rounded-md p-2.5 text-gray-700"
              >
                <span className="sr-only">Close menu</span>
                <XMarkIcon aria-hidden="true" className="size-6" />
              </button>


            </div>

            <div className="mt-6 flow-root">

              <div className="-my-6 divide-y divide-gray-500/10">
                <div className="space-y-2 py-6">


                  <Disclosure as="div" className="-mx-3">


                    <DisclosureButton className="group flex w-full items-center justify-between rounded-lg py-2 pl-3 pr-3.5 text-base/7 font-semibold text-gray-900 hover:bg-gray-50">
                      All Categories
                      <ChevronDownIcon aria-hidden="true" className="size-5 flex-none group-data-[open]:rotate-180" />
                    </DisclosureButton>


                    <DisclosurePanel className="mt-2 space-y-2">
                      {[...products].map((item,index) => (

                        <div className='flex items-center justify-start pt-1' key={index}>

                          <DisclosureButton
                            key={index}
                            as="a"
                           
                            className="block rounded-lg py-2 pl-6 pr-3 text-sm/7 font-semibold text-gray-900 hover:bg-gray-50"
                          >

                            <Link to={item.href}  onClick={() => setMobileMenuOpen(false)}>
                            {item.name}
                            </Link>
                          
                          </DisclosureButton>

                          <img src={item.icon} alt="logo" className='size-8' />

                        </div>
                      ))}
                    </DisclosurePanel>


                  </Disclosure>

                  <Link
                   to={'/aboutus'}
                    onClick={() => setMobileMenuOpen(false)}
                    className="-mx-3 block rounded-lg px-3 py-2 text-base/7 font-semibold text-gray-900 hover:bg-gray-50"
                  >
                    AboutUs
                  </Link>

                  <Link
                    to={'/contactus'}
                    onClick={() => setMobileMenuOpen(false)}
                    className="-mx-3 block rounded-lg px-3 py-2 text-base/7 font-semibold text-gray-900 hover:bg-gray-50"
                  >
                    Contact Us
                  </Link>


                  <Link
                    to={'/'}
                    onClick={() => setMobileMenuOpen(false)}
                    className="-mx-3 block rounded-lg px-3 py-2 text-base/7 font-semibold text-gray-900 hover:bg-gray-50"
                  >
                    Company
                  </Link>


                </div>


                <div className="py-6 grid gird-cols-4 gap-y-5">


                  <Link to={'/search'} className="text-sm/6 font-semibold text-gray-900 me-7 flex" onClick={() => setMobileMenuOpen(false)}>

                    Search<Search size={22} />

                  </Link>

                  <Link to={'/'} className="text-sm/6 font-semibold text-gray-900 me-7 flex" onClick={() => { setMobileMenuOpen(false)}}>

                    Cart <ShoppingCart size={22} />

                  </Link>


                  <Link to={'/'} className="text-sm/6 font-semibold text-gray-900 me-7 flex" onClick={() => setMobileMenuOpen(false)}>


                    Orders <ShoppingBasket size={22} />


                  </Link>

                  <Link to={'/'} className="text-sm/6 font-semibold text-gray-900 flex" onClick={() => setMobileMenuOpen(false)}>

                    Login <UserRound size={22} />

                  </Link>


                </div>
              </div>
            </div>
          </DialogPanel>
        </Dialog>


        {/* <Cart open={open} setOpen={setOpen} /> */}

      </header>

    </>








  )






}
