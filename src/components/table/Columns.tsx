import { ColumnDef, createColumnHelper } from "@tanstack/react-table";

export type Brewery = {
 "id": string,
"name": string,
"brewery_type": string,
"address_1": string,
"address_2": string,
"address_3": string,
"city": string,
"state_province": string,
"postal_code": string,
"country": string,
"longitude": number,
"latitude": number,
"phone": string,
"website_url": string,
"state": string,
"street": string
}

const columnHelper = createColumnHelper<Brewery>()

export const columns = [
    columnHelper.accessor("name", {
        header:"Name",
      cell:info=>info.getValue()
    }),
    columnHelper.accessor("brewery_type", {
        header:"Brewery Type",
      cell:info=>info.getValue()
    }),
    columnHelper.accessor("address_1", {
      header:"Address 1",
      cell:info=>info.getValue()
    }),
    columnHelper.accessor("address_2", {
      header:"Address 2",
      cell:info=>info.getValue()??"-"
    }),
    columnHelper.accessor("address_3", {
      header:"Address 3",
      cell:info=>info.getValue()??"-"
    }),
    columnHelper.accessor("city", {
        header:"City",
      cell:info=>info.getValue()??"-"
  }),
  
  
]