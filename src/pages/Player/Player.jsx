import React, { useState } from "react";
import "./Player.css";

const Player = () => {
  const [showProgress, setShowProgress] = useState(true);

  return (
    <div className="player-page">
      {showProgress && (
        <div className="progress-banner">
          <span>Progress note: local edits ready to commit.</span>
          <button
            className="progress-dismiss"
            onClick={() => setShowProgress(false)}
          >
            Dismiss
          </button>
        </div>
      )}

      <div className="player"></div>
    </div>
  );
};

export default Player;
