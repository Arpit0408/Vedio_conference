import React, { useEffect, useRef } from 'react';
import { useParams } from 'react-router-dom';
import { ZegoUIKitPrebuilt } from '@zegocloud/zego-uikit-prebuilt';

const RoomPage = () => {
  const { roomId } = useParams();
  const containerRef = useRef(null);

  useEffect(() => {
    const appID = 1031737122;
    const serverSecret = "7e83b6fec957cce9f572fbedb29ae1f3"; // replace with your real secret
    const userID = "user_" + Math.floor(Math.random() * 10000);
    const userName = "Arpit";

    const kitToken = ZegoUIKitPrebuilt.generateKitTokenForTest(
      appID,
      serverSecret,
      roomId,
      userID,
      userName
    );

    const zp = ZegoUIKitPrebuilt.create(kitToken);

    zp.joinRoom({
      container: containerRef.current,
      scenario: {
        mode: ZegoUIKitPrebuilt.VideoConference,
      },
    });
  }, [roomId]);

  return (
    <div className="room-page">
      <div ref={containerRef} style={{ width: '100vw', height: '100vh' }} />
    </div>
  );
};

export default RoomPage;
