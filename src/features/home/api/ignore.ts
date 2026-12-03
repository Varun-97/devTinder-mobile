import client from "../../../api/client"
import { ENDPOINTS } from "../../../api/endPoints"

const ignoreApi = async (id: string) => {
    const res = await client.post(`${ENDPOINTS.CONNECTION.IGNORE}${id}`)
    return res.data
}

export default ignoreApi
