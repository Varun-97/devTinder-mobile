import client from "../../../api/client"
import { ENDPOINTS } from "../../../api/endPoints"

const acceptApi = async (id: string) => {
    const res = await client.post(`${ENDPOINTS.CONNECTION.ACCEPT}${id}`)
    return res.data
}

export default acceptApi