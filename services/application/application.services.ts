import { ApplicationsData } from "@/data"
export async function getApplications (){
    return {success:true, data : ApplicationsData}
}