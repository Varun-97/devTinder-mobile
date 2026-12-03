import client from "../../../api/client"
import { ENDPOINTS } from "../../../api/endPoints"
import { UserProfile } from "../../../types/userType"

export interface ConnectionRequestItem extends Partial<UserProfile> {
    _id: string;
    fromUserId?: UserProfile;
    status?: string;
}

export interface ConnectRequestsResponse {
    data: ConnectionRequestItem[];
    message?: string;
}

const requestsApi = async (): Promise<ConnectRequestsResponse> => {
    const res = await client.get<ConnectRequestsResponse>(
        ENDPOINTS.CONNECTION.CONNECTION_REQUESTS_RECEIVED
    )
    return res.data
}

export default requestsApi
