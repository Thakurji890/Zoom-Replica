import { useRef, useState } from "react";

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
  let socketRef = useRef();
  let sockeIdRef = useRef();
  let localVideoRef = useRef();

  const [videoAvailable, setVideoAvailable] = useState(true);
  const [audioAvailable, setAudioAvailable] = useState(true);
  const [video, setVideo] = useState();
  const [audio, setAudio] = useState();
  const [screen, setScreen] = useState();
  const [showModel, setShowModel] = useState();
  const [screenAvailable, setScreenAvailable] = useState();
  const [messages, setMessages] = useState();
  const [message, setMessage] = useState();
  const [newMessages, setNewMessages] = useState(0);
  const [askForUsername, setAskForUsername] = useState(true);
  const [username, setUsername] = useState("");
  const [videos, setVideos] = useState([]);

  const videoRef = useRef([]);

  return <div>VideoMeet</div>;
};

export default VideoMeet;
