/* eslint-disable @typescript-eslint/no-explicit-any */
import AddDocsButton from "@/components/AddDocsButton";
import Header from "@/components/Header";
import { SignedIn, UserButton } from "@clerk/nextjs";
import { currentUser } from "@clerk/nextjs/server";
import { redirect } from "next/navigation";

export default async function Home() {
 const userClerk = await currentUser();

 if(!userClerk) return redirect("/sign-in");

 const docs: any[] = [];
  return (
    <div className="px-6 py-4">
      <Header className="sticky top-0 z-50">
        <div className="flex gap-2 items-center justify-between">
          <p className="text-lg font-semibold">Notifications</p>
          <SignedIn>
            <UserButton />
          </SignedIn>
        </div>
      </Header>
      {docs.length === 0 ? (
        <div className="flex flex-col items-center bg-card p-4 rounded-md justify-center">
          <p className="text-lg font-semibold mb-4">No documents</p>
          <AddDocsButton userId={userClerk.id} email={userClerk.emailAddresses[0].emailAddress}/>
        </div>
      ) : (
        <div className="mt-4">
          {docs.map((doc) => (
            <div key={doc.id} className="mb-4">
              <p>{doc.title}</p>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
