import axios from "axios";


export const CommonApi = async (reqmethod: any, apiurl: any, reqbody: any, headers: any) => {



    const config = {

        method: reqmethod,
        url: apiurl,
        data: reqbody,
        headers: headers? headers : { "Content-Type": "application/json" }


    }


    return await axios(config).then(res=>{return res}).catch(err=>{return err})



}