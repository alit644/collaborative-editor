"use client"
import Loader from "@/components/Loader";
import { LiveblocksProvider } from "@liveblocks/react";
import { RoomProvider } from "@liveblocks/react";
import { ClientSideSuspense } from "@liveblocks/react";
import React from "react";

const Provider = ({ children }: { children: React.ReactNode }) => {
  return (
    <div>
      <LiveblocksProvider
       authEndpoint={"/api/liveblocks-auth"}
      >
        <RoomProvider id="my-room">
          <ClientSideSuspense fallback={<Loader />}>
            {children}
          </ClientSideSuspense>
        </RoomProvider>
      </LiveblocksProvider>
    </div>
  );
};

export default Provider;
