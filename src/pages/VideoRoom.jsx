import React from 'react'
import {ZegoUIKitPrebuilt} from '@zegocloud/zego-uikit-prebuilt'
import { useParams } from "react-router-dom";

 function VideoRoom() {
   let {roomID}=useParams()
  const myMeeting=async(element)=>{
  const appID = Number(import.meta.env.VITE_ZEGO_APP_ID);
  const serverSecret = import.meta.env.VITE_ZEGO_SERVER_SECRET;
   const userName = prompt("Enter your name");
   const kitToken =  ZegoUIKitPrebuilt.generateKitTokenForTest(appID, serverSecret, roomID, Date.now().toString(), userName);
   const zp = ZegoUIKitPrebuilt.create(kitToken);
    zp.joinRoom({
        container: element,
        sharedLinks: [
          {
            name: 'copy link',
            url: `http://localhost:5173/room/${roomID}`,
          },
        ],
        scenario: {
          mode: ZegoUIKitPrebuilt.GroupCall, // To implement 1-on-1 calls, modify the parameter here to [ZegoUIKitPrebuilt.OneONoneCall].
        },
      })
}

 return (
    <div>
     <div ref={myMeeting}/>
    </div>
  )
}

export default VideoRoom;












