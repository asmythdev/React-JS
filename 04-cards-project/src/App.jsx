
import {Bookmark} from 'lucide-react'
import Card from './components/Card.jsx';
const App = () => {
  const jobOpenings = [
    {
      id: 1,
      brandLogo:
        "https://thumbs.dreamstime.com/b/amazon-logo-editorial-illustrative-white-background-eps-download-vector-jpeg-banner-ai-amazon-logo-editorial-illustrative-208329107.jpg",
      company: "Amazon",
      datePosted: "5 Days Ago",
      post: "Senior UI/UX Designer",
      tag1: "Part Time",
      tag2: "Senior Level",
      pay: "$120/hr",
      location: "Mumbai, India",
    },
    {
      id: 2,
      brandLogo: "https://cdn.simpleicons.org/google/4285F4",
      company: "Google",
      datePosted: "2 Days Ago",
      post: "Frontend Developer",
      tag1: "Full Time",
      tag2: "Junior Level",
      pay: "$100/hr",
      location: "Bangalore, India",
    },
    {
      id: 3,
      brandLogo:
        "https://thumb.wikimedia.org/wikipedia/commons/thumb/4/44/Microsoft_logo.svg/1280px-Microsoft_logo.svg.png?utm_source=commons.wikimedia.org&utm_campaign=index&utm_content=thumbnail",
      company: "Microsoft",
      datePosted: "1 Week Ago",
      post: "Software Engineer",
      tag1: "Full Time",
      tag2: "Mid Level",
      pay: "$95/hr",
      location: "Hyderabad, India",
    },
    {
      id: 4,
      brandLogo: "https://cdn.simpleicons.org/meta/0866FF",
      company: "Meta",
      datePosted: "3 Days Ago",
      post: "React Developer",
      tag1: "Full Time",
      tag2: "Senior Level",
      pay: "$130/hr",
      location: "Mumbai, India",
    },
    {
      id: 5,
      brandLogo: "https://cdn.simpleicons.org/netflix/E50914",
      company: "Netflix",
      datePosted: "10 Days Ago",
      post: "Backend Developer",
      tag1: "Full Time",
      tag2: "Mid Level",
      pay: "$140/hr",
      location: "Remote, India",
    },
    {
      id: 6,
      brandLogo: "https://cdn.simpleicons.org/apple/555555",
      company: "Apple",
      datePosted: "4 Days Ago",
      post: "iOS Developer",
      tag1: "Part Time",
      tag2: "Mid Level",
      pay: "$115/hr",
      location: "Pune, India",
    },
    {
      id: 7,
      brandLogo: "https://cdn.simpleicons.org/nvidia/76B900",
      company: "NVIDIA",
      datePosted: "2 Weeks Ago",
      post: "Machine Learning Engineer",
      tag1: "Full Time",
      tag2: "Senior Level",
      pay: "$150/hr",
      location: "Bangalore, India",
    },
    {
      id: 8,
      brandLogo:
        "https://blog.adobe.com/en/publish/2020/05/28/media_1d87bf78b1ce19defbef0c7858b4df696215a4048.png?width=750&format=png&optimize=medium",
      company: "Adobe",
      datePosted: "6 Days Ago",
      post: "UI/UX Designer",
      tag1: "Full Time",
      tag2: "Junior Level",
      pay: "$85/hr",
      location: "Noida, India",
    },
    {
      id: 9,
      brandLogo: "https://cdn.simpleicons.org/uber/000000",
      company: "Uber",
      datePosted: "3 Weeks Ago",
      post: "Data Scientist",
      tag1: "Full Time",
      tag2: "Mid Level",
      pay: "$125/hr",
      location: "Gurgaon, India",
    },
    {
      id: 10,
      brandLogo:"https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTF4TZC1Al97v9hivWBEMTbbBKFGbsu-YXwsq7SztmyMMdYpiDCTfJv0RfY&s=10",
      company: "Salesforce",
      datePosted: "10 Weeks Ago",
      post: "Associate Software Engineer",
      tag1: "Full Time",
      tag2: "Junior Level",
      pay: "$95/hr",
      location: "Hyderabad, India",
    },
  ];

// export default jobs;
  return (
    <div className="parent">
      {jobOpenings.map(function(elem, idx){
        return (
          <div key={idx}>
            <Card
              company={elem.company}
              post={elem.post}
              tag1={elem.tag1}
              tag2={elem.tag2}
              pay={elem.pay}
              location={elem.location}
              brandLogo={elem.brandLogo}
            />
          </div>
        );
      })}
    </div>
  );
}

export default App
