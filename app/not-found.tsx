import { Button } from "@/components/ui/button";
import Link from "next/link";

const page = () => {
  return (
    <div className="text-center">
      <h2 className="text-2xl text-center p-10">page not found</h2>
      <Link href={"/admin"}>
        <Button>Home</Button>
      </Link>
    </div>
  );
};

export default page;
