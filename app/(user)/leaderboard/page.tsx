"use client"
import { useUser } from "@clerk/nextjs";


function page() {
  const { user } = useUser();

  console.log(user?.imageUrl);
  return (
    <div>page</div>
  )
}

export default page