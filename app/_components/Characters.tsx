import { prisma } from "@/lib/db";
import Link from "next/link";
import { NextRequest } from "next/server";

export const Characters = async () => {
  const getCharacters = await prisma.character.findMany();
  console.log(getCharacters);

  if (getCharacters.length === 0) {
    return <div>no characters yet</div>;
  }

  return (
    <div>
      {getCharacters.map((char) => {
        return (
          <div key={char.id}>
            <Link href={`/chatPage/${char.id}`}>{char.name}</Link>
          </div>
        );
      })}
    </div>
  );
};
