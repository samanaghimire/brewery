

import { API_ROUTES } from "@/utils/api"
import { httpClient } from "@/utils/httpClient"

export const fetchLists = async () => {
    const result = await httpClient.get(API_ROUTES.list);
    return result
}