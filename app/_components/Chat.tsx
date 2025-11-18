"use client";
import { NextRequest } from "next/server";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
export const Chat = async () => {
  return (
    <div>
      <Input placeholder="write a chat" />
      <Button>send</Button>
    </div>
  );
};
