import { useEffect, useState } from 'react'
import {
    Dialog,
    DialogBackdrop,
    DialogPanel,
    Disclosure,
    DisclosureButton,
    DisclosurePanel,
} from '@headlessui/react'
import { XMarkIcon } from '@heroicons/react/24/outline'
import { FunnelIcon, MinusIcon, PlusIcon } from '@heroicons/react/20/solid'
import Filtertext from '@/Hooks/FilterText'
import { Products } from '@/Hooks/Products'
import MainLoader from '@/Components/MainLoader'








export default function FilterPage() {


    const [mobileFiltersOpen, setMobileFiltersOpen] = useState(false)

    // Filtered Products
    const [ProductsData, SetProductsData] = useState([])

    // Filter Text
    const { FilterData, UpdateKey } = Filtertext()

    // Product Datas
    const { data, isError, isLoading, isSuccess } = Products()

    console.log(data);


    interface Option {
        value: string;
        label: string;
    }


    interface Section {
        id: string;
        name: string;
        options: Option[];
    }

    interface Item {
        category: string;

    }



    const filters: Section[] = [

        {
            id: 'category',
            name: 'Category',
            options: [
                { value: 'new arrivals', label: 'New Arrivals' },
                { value: 'Laptops', label: 'Laptops' },
                { value: 'Smart Watches', label: 'Smart Watches' },
                { value: 'Kitchen Appliances', label: 'Kitchen Appliances' },
                { value: 'WASHING MACHINE', label: 'Washing Machines' },
                { value: 'Tv', label: 'Televisions' },
                { value: 'Home Appliances', label: 'Home Appliences' },
                { value: 'Mobiles', label: 'Mobiles' },
                { value: 'Refrigerator', label: 'Refrigerator' },
                { value: 'AC', label: 'Air Conditioner' },
                { value: 'Tablets', label: 'Tablets' },
                { value: 'Printers & Scanners', label: 'Printer & Scanners' },
            ],
        },

    ]



    // filtering
    useEffect(() => {

        if (!data || isLoading || isError) return;


        const lowerCaseFilterData = FilterData?.map(filter => filter.toUpperCase());

        const filteredData = data.filter((item: Item) => {

            const categoryMatch = lowerCaseFilterData?.length === 0 || lowerCaseFilterData?.includes(item.category.toUpperCase())

            return categoryMatch

        })

        SetProductsData(filteredData)


    }, [FilterData, isSuccess, data])





    return (


        <>



            <div className="bg-white">


                <div>

                    {/* Mobile filter dialog */}
                    <Dialog open={mobileFiltersOpen} onClose={setMobileFiltersOpen} className="relative z-40 lg:hidden">

                        <DialogBackdrop
                            transition
                            className="fixed inset-0 bg-black/25 transition-opacity duration-300 ease-linear data-[closed]:opacity-0"
                        />

                        <div className="fixed inset-0 z-40 flex">

                            <DialogPanel
                                transition
                                className="relative ml-auto flex size-full max-w-xs transform flex-col overflow-y-auto bg-white py-4 pb-12 shadow-xl transition duration-300 ease-in-out data-[closed]:translate-x-full"
                            >
                                <div className="flex items-center justify-between px-4">
                                    <h2 className="text-lg font-medium text-gray-900">Filters</h2>
                                    <button
                                        type="button"
                                        onClick={() => setMobileFiltersOpen(false)}
                                        className="-mr-2 flex size-10 items-center justify-center rounded-md bg-white p-2 text-gray-400"
                                    >
                                        <span className="sr-only">Close menu</span>
                                        <XMarkIcon aria-hidden="true" className="size-6" />
                                    </button>
                                </div>

                                {/* Filters */}
                                <form className="mt-4 border-t border-gray-200">
                                    <h3 className="sr-only">Categories</h3>


                                    {filters.map((section) => (
                                        <Disclosure defaultOpen={true} key={section.id} as="div" className="border-t border-gray-200 px-4 py-6">
                                            <h3 className="-mx-2 -my-3 flow-root">
                                                <DisclosureButton className="group flex w-full items-center justify-between bg-white px-2 py-3 text-gray-400 hover:text-gray-500">
                                                    <span className="font-medium text-gray-900">{section.name}</span>
                                                    <span className="ml-6 flex items-center">
                                                        <PlusIcon aria-hidden="true" className="size-5 group-data-[open]:hidden" />
                                                        <MinusIcon aria-hidden="true" className="size-5 [.group:not([data-open])_&]:hidden" />
                                                    </span>
                                                </DisclosureButton>
                                            </h3>
                                            <DisclosurePanel className="pt-6">
                                                <div className="space-y-6">
                                                    {section.options.map((option, optionIdx) => (
                                                        <div key={option.value} className="flex items-center">
                                                            <input
                                                                defaultValue={option.value}
                                                                onChange={(e) => { UpdateKey(e.target.value) }}
                                                                checked={FilterData?.includes(option.value)}
                                                                id={`filter-mobile-${section.id}-${optionIdx}`}
                                                                name={`${section.id}[]`}
                                                                type="checkbox"
                                                                className="size-4 rounded border-gray-300 text-indigo-600 focus:ring-indigo-500"
                                                            />
                                                            <label
                                                                htmlFor={`filter-mobile-${section.id}-${optionIdx}`}
                                                                className="ml-3 min-w-0 flex-1 text-gray-500"
                                                            >
                                                                {option.label}
                                                            </label>
                                                        </div>
                                                    ))}
                                                </div>
                                            </DisclosurePanel>
                                        </Disclosure>
                                    ))}
                                </form>
                            </DialogPanel>

                        </div>

                    </Dialog>

                    <main className="mx-auto w-full px-4 sm:px-6 lg:px-8">

                        <div className="flex items-baseline justify-between border-b border-gray-200 pb-6 pt-3">

                            <h1 className="text-2xl sm:text-4xl font-bold tracking-tight text-gray-900">{ProductsData?.length} Products Found</h1>

                            <div className="flex items-center">

                                <button
                                    type="button"
                                    onClick={() => setMobileFiltersOpen(true)}
                                    className="-m-2 ml-4 p-2 text-gray-400 hover:text-gray-500 sm:ml-6 lg:hidden"
                                >
                                    <span className="sr-only">Filters</span>
                                    <FunnelIcon aria-hidden="true" className="size-5" />
                                </button>


                            </div>


                        </div>

                        <section aria-labelledby="products-heading" className="pb-24 pt-6">


                            <h2 id="products-heading" className="sr-only">
                                Products
                            </h2>


                            <div className="grid grid-cols-1 gap-x-8 gap-y-10 lg:grid-cols-5">


                                {/* Filters */}
                                <form className="hidden lg:block">


                                    <h3 className="sr-only">Categories</h3>



                                    {filters.map((section) => (

                                        <Disclosure defaultOpen={true} key={section.id} as="div" className="border-b border-gray-200 py-6">

                                            <h3 className="-my-3 flow-root">
                                                <DisclosureButton className="group flex w-full items-center justify-between bg-white py-3 text-sm text-gray-400 hover:text-gray-500">
                                                    <span className="font-medium text-gray-900">{section.name}</span>
                                                    <span className="ml-6 flex items-center">
                                                        <PlusIcon aria-hidden="true" className="size-5 group-data-[open]:hidden" />
                                                        <MinusIcon aria-hidden="true" className="size-5 [.group:not([data-open])_&]:hidden" />
                                                    </span>
                                                </DisclosureButton>
                                            </h3>

                                            <DisclosurePanel className="pt-6">
                                                <div className="space-y-4">
                                                    {section.options.map((option, optionIdx) => (
                                                        <div key={option.value} className="flex items-center">
                                                            <input
                                                                defaultValue={option.value}
                                                                onChange={(e) => { UpdateKey(e.target.value) }}
                                                                checked={FilterData?.includes(option.value)}
                                                                id={`filter-${section.id}-${optionIdx}`}
                                                                name={`${section.id}[]`}
                                                                type="checkbox"
                                                                className="size-4 rounded border-gray-300 text-indigo-600 focus:ring-indigo-500"
                                                            />
                                                            <label htmlFor={`filter-${section.id}-${optionIdx}`} className="ml-3 text-sm text-gray-600">
                                                                {option.label}
                                                            </label>
                                                        </div>
                                                    ))}
                                                </div>
                                            </DisclosurePanel>
                                        </Disclosure>


                                    ))}


                                </form>



                                {/* Product grid */}
                                <div className="lg:col-span-4 sm:px-4 flex sm:block justify-center">




                                    {

                                        isLoading || isError ?


                                            <MainLoader />


                                            :


                                            ProductsData?.length > 0 ?

                                                <section className='grid sm:grid-cols-4 grid-cols-1 gap-y-4'>

                                                    {ProductsData?.map((item: any, index: number) => (

                                                        <a key={index}>

                                                            <div className="group relative w-full sm:max-w-64 sm:me-7 border p-3 hover:shadow-lg">

                                                                <div className="relative aspect-h-1 aspect-w-1 w-full overflow-hidden bg-white lg:aspect-none group-hover:opacity-85 lg:h-[13rem]">

                                                                    {

                                                                        item?.trending &&

                                                                        <div className="badge-shimmer absolute top-2  left-2 bg-red-600 text-white text-xs font-bold px-2 py-1 rounded">
                                                                            Trending Now
                                                                        </div>


                                                                    }


                                                                    {

                                                                        item?.offer_status &&

                                                                        <div className="relative">
                                                                            <div className="absolute -top-0 left-60 sm:left-44 bg-red-600 text-white text-xs font-bold w-12 h-12 rounded-full flex items-center justify-center text-center">
                                                                                {item?.offer_status ? `${item.offer_percentage}% OFF` : " "}

                                                                            </div>
                                                                        </div>

                                                                    }

                                                                    {/* Image */}
                                                                    <img
                                                                        alt="img"
                                                                        src={item?.image}
                                                                        className="w-auto h-auto object-contain"
                                                                        loading='lazy'
                                                                    />


                                                                </div>


                                                                <div className="flex flex-col justify-between">

                                                                    <div>
                                                                        {/* Name of the product */}
                                                                        <h3 className="text-sm text-gray-700 text-center">


                                                                            {item?.product}


                                                                        </h3>

                                                                    </div>

                                                                    {/* Price */}
                                                                    <div className="flex items-center justify-center p-2">

                                                                        <p className="text-xl font-medium text-gray-900 text-center me-3">₹{item?.offer_status ? item.offer_price : item.price}</p>
                                                                        <p className="text-sm font-medium text-gray-400  text-center  line-through">{item?.offer_status ? `₹ ${item.price}` : " "}</p>

                                                                    </div>

                                                                    {/* Stock */}
                                                                    <div className="w-full flex items-center justify-center">


                                                                        <div className=" bg-green-600 text-white text-xs font-bold px-2 py-1 rounded">
                                                                            In Stock
                                                                        </div>

                                                                    </div>


                                                                </div>


                                                            </div>

                                                        </a>




                                                    ))

                                                    }



                                                </section>

                                                :

                                                <div className='text-center text-7xl font-medium italic'>No Products Found<i className="fa-solid fa-ban"></i></div>

                                    }

                                </div>

                            </div>

                        </section>



                    </main>





                </div>
            </div>





        </>



    )




}
