"use client"

import React from "react";
import Page from "./brewery/page";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";

export default function Home() {
   const [queryClient] = React.useState(() => new QueryClient());


  return (
    <QueryClientProvider client={queryClient}>

    <div className="font-sans grid grid-rows-[20px_1fr_20px] items-center justify-items-center min-h-screen p-8 pb-20 gap-16 sm:p-20">
     <Page />
    </div>
    </QueryClientProvider>
  );
}
