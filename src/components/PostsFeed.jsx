import React from "react";
import { FaHeart, FaComment, FaShare } from "react-icons/fa";

const posts = [
  {
    img: "https://images.pexels.com/photos/3184432/pexels-photo-3184432.jpeg",
    text: "Excited to share my new React project! #WebDevelopment ",
    likes: 120,
    comments: 25,
    shares: 10,
  },
  {
    img: "https://images.pexels.com/photos/70497/pexels-photo-70497.jpeg",
    text: "Morning vibes in nature 🌅 #Peaceful #NatureLover",
    likes: 98,
    comments: 12,
    shares: 5,
  },
  {
    img: "https://images.pexels.com/photos/3184454/pexels-photo-3184454.jpeg",
    text: "Collaboration brings innovation! #Teamwork #BusinessAnalysis",
    likes: 150,
    comments: 30,
    shares: 18,
  },
   {
    img: "https://images.pexels.com/photos/29850810/pexels-photo-29850810.jpeg",
    text: "Collaboration brings innovation! #Teamwork #BusinessAnalysis",
    likes: 150,
    comments: 30,
    shares: 18,
  },
];

const PostsFeed = () => {
  return (
    <section className="feed">
      {/* ✅ Menu Tabs with Stats */}
      <nav className="feed-menu d-flex justify-content-between align-items-center flex-wrap mb-4">
        <p>Posts <strong>10</strong></p>
        <p className="active">Photos <strong>35</strong></p>
        <p>Videos <strong>12</strong></p>
        <p>Likes <strong>150</strong></p>
        <p>Messages <strong>10</strong></p>
      </nav>

   

      

      {/* ✅ Posts Grid (2 per row) */}
     <div className="row">
  {posts.map((post, idx) => (
    <div key={idx} className="col-lg-6 col-md-6 mb-4 d-flex">
      <article className="post-card p-3 shadow-sm bg-white rounded h-100 w-100 d-flex flex-column justify-content-between">
        <div>
          <img src={post.img} alt="Post" className="img-fluid rounded mb-2" />
          <p>{post.text}</p>
        </div>
        <div className="post-stats d-flex justify-content-between text-secondary mt-2">
          <span><FaHeart /> {post.likes}</span>
          <span><FaComment /> {post.comments}</span>
          <span><FaShare /> {post.shares}</span>
        </div>
      </article>
    </div>
  ))}
</div>

    </section>
  );
};

export default PostsFeed;
