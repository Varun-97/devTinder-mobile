import client from "../../../api/client"
import { ENDPOINTS } from "../../../api/endPoints"
import { UserProfile } from "../../../types/userType"

export interface ConnectionsResponse {
    data: UserProfile[];
    message?: string;
}

const connectionsApi = async (): Promise<ConnectionsResponse> => {
    const res = await client.get<ConnectionsResponse>(ENDPOINTS.CONNECTION.CONNECTIONS)
    return res.data
}

export default connectionsApi
