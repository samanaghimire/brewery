"use client"

import Datatable from "@/components/table/Datatable";
import { useFetchList } from "@/hooks/useFetchList"

export default  function Page() {
    const {data} = useFetchList();
    console.log(data,"datasss")
    return (
        <div>
            <Datatable data={data||[]} /> 
      </div>
   
  )
}