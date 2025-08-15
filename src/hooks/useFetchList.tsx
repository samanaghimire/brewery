"use client"

import { fetchLists } from "@/api"
import { API_ROUTES } from "@/utils/api"
import { useQuery } from "@tanstack/react-query"

export const useFetchList = () => {
    return useQuery({
        queryKey: [API_ROUTES.list],
        queryFn: fetchLists,
        select:(data)=>data.data
    })
}