/* eslint-disable @typescript-eslint/no-unsafe-member-access */
/* eslint-disable @typescript-eslint/no-unsafe-call */
/* eslint-disable @typescript-eslint/no-unsafe-assignment */

import { useRef, useState } from "react";
import YouTube, { type YouTubeProps, type YouTubePlayer } from "react-youtube";
import { QrCode } from "./qr-code";
import { type VideoInPlaylist } from "party";
import { decode } from "html-entities";
import { cn } from "~/lib/utils";
import { Button } from "./ui/ui/button";
import { MicVocal, SkipForward, Youtube, Cast } from "lucide-react";
import { Spinner } from "./ui/ui/spinner";
import axios from 'axios'; //DVP add
import { api } from "~/trpc/react";
import { env } from "~/env";
import Image from "next/image";

type Props = {
  joinPartyUrl: string;
  video: VideoInPlaylist;
  isFullscreen: boolean;
  onPlayerEnd: () => void;
};

export function Player({
  joinPartyUrl,
  video,
  isFullscreen = false,
  onPlayerEnd,
}: Props) {
  const playerRef = useRef<YouTubePlayer>(null);

  const [isReady, setIsReady] = useState(false);
  const [showOpenInYouTubeButton, setShowOpenInYouTubeButton] = useState(false);
  const [isPlaying, setIsPlaying] = useState(false);

  const opts: YouTubeProps["opts"] = {
    playerVars: {
      // https://developers.google.com/youtube/player_parameters
      start: 0,
      autoplay: 0,
      rel: 0,
      controls: 1,
    },
  };

  const onPlayerReady: YouTubeProps["onReady"] = (event) => {
    console.log("Player ready", { event });
    // access to player in all event handlers via event.target
    playerRef.current = event.target;

    const playerState = event.target.getPlayerState();

    if (playerState !== -1) {
      setIsReady(true);
    }
  };

  const onPlayerPlay: YouTubeProps["onPlay"] = (_event) => {
    console.log("handlePlay");
    setIsPlaying(true);
  };

  const onPlayerPause: YouTubeProps["onPause"] = (_event) => {
    console.log("handlePause");
    setIsPlaying(false);
  };

  const onPlayerError: YouTubeProps["onError"] = (_event) => {
    setShowOpenInYouTubeButton(true);
  };

  const openYouTubeTab = () => {
      window.open(
      `https://www.youtube.com/watch?v=${video.id}#mykaraokeparty`,
      "_blank",
      "fullscreen=yes"
    );

    if (onPlayerEnd) {
      onPlayerEnd();
    }
  };

  const [data, setData] = useState<string | null>(null);
  const [loading, setLoading] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);
  const {
    data: castQueryData,
    isError: castQueryError, 
    refetch,
    isLoading: castQueryLoading,
    isFetched,
  } = api.cast.castToTV.useQuery(
    {
      URL: `${video.id}`,
    },
    {
      enabled: false, // Prevent the query from running automatically
    }
  );

  const castToTV = async () => {
    setLoading(true);
    setError(null);
    
    await refetch(); // trigger the cast API call

    if (castQueryError) {
      setError("Error Casting To TV");
    }else{
      setData("casted successfully");
    }
    setLoading(false);
  }
  return (
    <div
      className={cn(
        "mx-auto flex h-full w-full flex-col items-center justify-between space-y-6 p-4 pb-1 text-center",
        isFullscreen && "bg-gradient" 
      )}
    >
      <div className="absolute top-0 right-3 z-10 h-20 w-auto">
        <Image
          src={env.NEXT_PUBLIC_MY_LOGO}
          priority={true}
          className="rounded-lg hover:opacity-50"
          width={70}
          height={70}
          alt="Logo"
        />
      </div>
      <div>
        <h1 className="text-outline scroll-m-20 text-4xl font-extrabold tracking-tight lg:text-5xl">
          {decode(video.title)}
        </h1>
        <h2 className="text-outline scroll-m-20 text-3xl font-bold tracking-tight lg:text-4xl">
          <MicVocal className="mr-2 inline text-primary" size={32} />
          {video.singerName}
          <MicVocal
            className="ml-2 inline scale-x-[-1] transform text-primary"
            size={32}
          />
        </h2>
      </div>

      <div>
        <Button
          size="lg"
          type="button"
          className="w-fit self-center animate-in fade-in zoom-in"
          onClick={castToTV} disabled={loading}
        >
          {loading ? 'Casting...' : 'Cast to TV'}
          <Cast className="ml-2" />
        </Button>
      </div>
      <div>
        {error && <p style={{ color: 'red' }}>Error: {error}</p>}
        <div className="mt-2">
          <Button
            className="animate-in fade-in zoom-in"
            variant={"secondary"}
            type="button"
            onClick={() => {
              onPlayerEnd();
            }}
          >
            <SkipForward className="mr-2 h-5 w-5" />
            Skip/Next
          </Button>
        </div>
      </div>

      <div className="relative flex w-full basis-1/4 items-start text-center flex-wrap">
        <QrCode url={joinPartyUrl} />
        <a
          href={joinPartyUrl}
          target="_blank"
          className="font-mono text-xs text-white pl-4"
        >
          {joinPartyUrl.split("//")[1]}
        </a>
      </div>
    </div>
  );
}
