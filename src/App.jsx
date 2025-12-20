import React from 'react'
import Card from "./component/card";

const jobs = [
  {
    company: "Amazon",
    time: "5 days ago",
    title: "Senior UI/UX Designer",
    type: "Part-time",
    level: "Senior level",
    price: "$120/hr",
    location: "San Francisco, CA",
    image: "https://i.pinimg.com/600x315/36/ff/72/36ff72fc8d310f1353ecb2e5862296ab.jpg"
  },
  {
    company: "Google",
    time: "2 days ago",
    title: "Frontend Developer",
    type: "Full-time",
    level: "Mid level",
    price: "$100/hr",
    location: "New York, USA",
    image: "https://crystalpng.com/wp-content/uploads/2025/05/google-logo-png.png"
  },
   {
    company: "Microsoft",
    time: "1 day ago",
    title: "React JS Developer",
    type: "Full-time",
    level: "Senior level",
    price: "$110/hr",
    location: "Seattle, USA",
    image: "https://techforgood.com.au/cdn/shop/collections/5eef3a3260847d0d2783a76d_Microsoft-Logo-PNG-Transparent-Image.png?v=1729489118&width=636"
  },
    {
    company: "Netflix",
    time: "3 days ago",
    title: "UI Designer",
    type: "Contract",
    level: "Junior level",
    price: "$90/hr",
    location: "Los Angeles, CA",
    image: "https://i.pinimg.com/1200x/9e/a0/1d/9ea01d1a050f773d5f43c0d9362def36.jpg"
  },
  {
    company: "Meta",
    time: "Just now",
    title: "Product Designer",
    type: "Full-time",
    level: "Mid level",
    price: "$130/hr",
    location: "Remote",
    image: "https://images.rawpixel.com/image_800/cHJpdmF0ZS9sci9pbWFnZXMvd2Vic2l0ZS8yMDIyLTA0L3YxMDkxLTAzLXhfMS5qcGc.jpg"
  },
    {
    company: "Adobe",
    time: "6 days ago",
    title: "UX Researcher",
    type: "Part-time",
    level: "Senior level",
    price: "$115/hr",
    location: "Austin, TX",
    image: "https://images.seeklogo.com/logo-png/31/2/adobe-logo-png_seeklogo-318694.png"
  },
  {
  company: "Tesla",
  time: "4 days ago",
  title: "UI Engineer",
  type: "Full-time",
  level: "Senior level",
  price: "$140/hr",
  location: "Palo Alto, CA",
  image: "https://i.pinimg.com/1200x/9f/a2/72/9fa27262c20058ba2b9c504529dafebb.jpg"
},
{
  company: "Spotify",
  time: "1 week ago",
  title: "Frontend React Developer",
  type: "Contract",
  level: "Mid level",
  price: "$105/hr",
  location: "Stockholm, Sweden",
  image: "https://cdn.pixabay.com/photo/2016/10/22/00/15/spotify-1759471_1280.jpg"
}

];

const App = () => {
  return (
    <div style={{ display: "flex",justifyContent: "center",marginTop: "20px", gap: "20px", flexWrap: "wrap" }}>
      {jobs.map((job, index) => (
        <Card key={index} {...job} />
      ))}
    </div>
  );
};

export default App;
