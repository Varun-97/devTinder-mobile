import client from "../../../api/client"
import { ENDPOINTS } from "../../../api/endPoints"

const intrestedApi = async (id: any) => {
    const res = await client.post(`${ENDPOINTS.CONNECTION.INTRESTED}${id}`)
    return res.data
}

export default intrestedApi