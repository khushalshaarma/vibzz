import "./rightBar.scss";
import img1 from "../../assets/img1.webp"; // Make sure this path is correct

const suggestions = [
  {
    name: "Pratik Rai",
    img: "https://randomuser.me/api/portraits/men/11.jpg",
  },
  {
    name: "Darshan B",
    img: "https://randomuser.me/api/portraits/men/12.jpg",
  },
];

const activities = [
  {
    name: "Devid Deshmukh",
    img: "https://randomuser.me/api/portraits/men/13.jpg",
    action: "changed their cover picture",
    time: "1 min ago",
  },
  {
    name: "Arpit Choudhary",
    img: "https://randomuser.me/api/portraits/men/14.jpg",
    action: "liked your post",
    time: "3 min ago",
  },
  {
    name: "Reyansh Dhuware",
    img: img1, // ✅ Use imported image here
    action: "liked child porn",
    time: "5 sec ago",
  },
  {
    name: "Archit Ghulane",
    img: "https://randomuser.me/api/portraits/men/15.jpg",
    action: "commented on your photo",
    time: "5 min ago",
  },
];

const onlineFriends = [
  {
    name: "Prajwal Belekar",
    img: "https://randomuser.me/api/portraits/men/16.jpg",
  },
  {
    name: "Himanshu",
    img: "https://randomuser.me/api/portraits/men/17.jpg",
  },
  {
    name: "Devid Deshmukh",
    img: "https://randomuser.me/api/portraits/men/18.jpg",
  },
  {
    name: "Arpit Choudhary",
    img: "https://randomuser.me/api/portraits/men/19.jpg",
  },
  {
    name: "Archit Ghulane",
    img: "https://randomuser.me/api/portraits/men/20.jpg",
  },
];

const RightBar = () => {
  return (
    <div className="rightBar">
      <div className="container">
        {/* Suggestions */}
        <div className="item">
          <span>Suggestions For You</span>
          {suggestions.map((user, i) => (
            <div className="user" key={i}>
              <div className="userInfo">
                <img src={user.img} alt={user.name} />
                <span>{user.name}</span>
              </div>
              <div className="buttons">
                <button>Follow</button>
                <button>Dismiss</button>
              </div>
            </div>
          ))}
        </div>

        {/* Latest Activities */}
        <div className="item">
          <span>Latest Activities</span>
          {activities.map((activity, i) => (
            <div className="user" key={i}>
              <div className="userInfo">
                <img src={activity.img} alt={activity.name} />
                <p>
                  <span>{activity.name}</span> {activity.action}
                </p>
              </div>
              <span>{activity.time}</span>
            </div>
          ))}
        </div>

        {/* Online Friends */}
        <div className="item">
          <span>Online Friends</span>
          {onlineFriends.map((friend, i) => (
            <div className="user" key={i}>
              <div className="userInfo">
                <img src={friend.img} alt={friend.name} />
                <div className="online" />
                <span>{friend.name}</span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default RightBar;
