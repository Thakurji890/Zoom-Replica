const server_url = "http://localhost:3300";

let connections = {};
const peerConfigConnections = {
  iceServers: [
    {
      urls: "iphone-stun.strato-iphone.de:3478",
    },
  ],
};

const VideoMeet = () => {
  return <div>VideoMeet</div>;
};

export default VideoMeet;
