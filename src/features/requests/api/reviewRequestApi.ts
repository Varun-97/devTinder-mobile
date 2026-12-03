import client from "../../../api/client"
import { ENDPOINTS } from "../../../api/endPoints"

export type ReviewRequestStatus = 'accepted' | 'rejected'

export interface ReviewRequestVariables {
    requestId: string;
    status: ReviewRequestStatus;
}

const REVIEW_ENDPOINTS: Record<ReviewRequestStatus, string> = {
    accepted: ENDPOINTS.CONNECTION.REVIEW_ACCEPTED,
    rejected: ENDPOINTS.CONNECTION.REVIEW_REJECTED,
}

const reviewRequestApi = async ({ requestId, status }: ReviewRequestVariables) => {
    const res = await client.post(`${REVIEW_ENDPOINTS[status]}${requestId}`)
    return res.data
}

export default reviewRequestApi
