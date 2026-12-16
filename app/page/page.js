import { headers } from "next/headers";
import { Suspense } from "react";

async function Visitor() {
  return <p>Visitor: {(await headers()).get("x-visitor")}</p>;
}

export default function Page() {
  return (
    <>
      <h1>Static shell</h1>
      <Suspense fallback={<p>Loading</p>}>
        <Visitor />
      </Suspense>
    </>
  );
}
