import { prisma } from "@/lib/db";
import { Characters } from "./_components/Characters";

const Page = () => {
  return (
    <div>
      <Characters />
    </div>
  );
};

export default Page;
