import { useQuery } from "@tanstack/react-query"
import { GetAllProducts } from "@/Services/AllApi";



export const Products = () => {

    return useQuery({

        queryKey: ["Product"],
        queryFn: async () => {

            try {

                const response = await GetAllProducts();
                return response.data;


            } catch (error) {


                console.error("Error fetching products:", error);
                throw error; 
            }


        },

        refetchOnWindowFocus: false

    })

}