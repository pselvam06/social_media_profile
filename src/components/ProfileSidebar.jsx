import React from "react";

const ProfileSidebar = () => {
  return (
    <aside className="sidebar">
      <div className="sidebar-card">
        <h3 className="sidebar-header">About Me</h3>
        <p>
          Passionate about technology, analytics, and innovation. Always
          learning and exploring new tools to improve business insights.
        </p>
      </div>

      <div className="container mt-3 shadow-sm p-3 bg-light rounded">
        <h3 className="stats-header">Stats</h3>
        <div className="row text-center">
          <div className="col-6 mb-3">
            <strong>1250</strong> <br />
            <span>Followers</span>
          </div>
          <div className="col-6 mb-3">
            <strong>340</strong> <br />
            <span>Likes</span>
          </div>
          <div className="col-6 mb-3">
            <strong>56</strong> <br />
            <span>Posts</span>
          </div>
          <div className="col-6 mb-3">
            <strong>56</strong> <br />
            <span >Collections</span>
          </div>
        </div>
      </div>
    </aside>
  );
};

export default ProfileSidebar;
