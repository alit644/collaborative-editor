"use client";
import React from "react";
import { RoomProvider } from "@liveblocks/react";
import { ClientSideSuspense } from "@liveblocks/react";
import Header from "./Header";
import { SignedOut, SignInButton, SignedIn, UserButton } from "@clerk/nextjs";
import Editor from "./editor/Editor";
import Loader from "./Loader";

const Room = () => {
  return (
    <div>
      <RoomProvider id="my-room">
        <ClientSideSuspense fallback={<Loader />}>
          <Header>
            <div>
              <p className="text-white font-semibold text-lg">Share</p>
            </div>
            <SignedOut>
              <SignInButton />
            </SignedOut>
            <SignedIn>
              <UserButton />
            </SignedIn>
          </Header>
          <div className="px-6">
            <Editor />
          </div>
        </ClientSideSuspense>
      </RoomProvider>
    </div>
  );
};

export default Room;
