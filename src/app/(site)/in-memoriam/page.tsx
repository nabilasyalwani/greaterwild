import type { Metadata } from "next";
import { getAuthor } from "@/entities/author/server";
import {
  Biography,
  Chapter,
  Farewell,
  FriendsEyes,
  Heartbeat,
  MemoriamHero,
  MemoriamSky,
  Photographs,
  Quotes,
} from "@/widgets/memoriam-story";
import { MessageWall } from "@/widgets/message-wall";

export const metadata: Metadata = {
  title: "In Memoriam",
  description:
    "For Ainun Nabila Ramadhani (Inun), who began GreaterWild in 2021.",
};

export default function InMemoriamPage() {
  const author = getAuthor();
  return (
    <div className="relative -mt-[92px] overflow-hidden bg-[linear-gradient(180deg,#1A1D27_0%,#1A1D27_30%,#1E2E4D_75%,#224581_100%)] pt-[92px]">
      <MemoriamSky />
      <MemoriamHero author={author} />
      <Biography bio={author.biography} />
      <Heartbeat />
      <Photographs photos={author.photos} />
      <Quotes quotes={author.quotes} />
      <Heartbeat />
      <FriendsEyes friends={author.friends} />
      <Chapter id="wall">
        <MessageWall />
      </Chapter>
      <Farewell />
    </div>
  );
}
