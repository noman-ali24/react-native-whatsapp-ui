import { IMAGES } from "../../assets";

const CallsList = [
  {
    id: 1,
    name: "Hussain",
    count: 3,
    time: "Yesterday, 9:12 pm",
    type: "call-received",
    iconColor: "green",
    Image: IMAGES.profile1Icon, // ✅ direct use, no require()

  },
  {
    id: 2,
    name: "Raza",
    count: 1,
    time: "Today, 2:45 pm",
    type: "call-missed",
    iconColor: "red",
    Image: IMAGES.profile2Icon, // ✅ direct use, no require()

  },
  {
    id: 3,
    name: "Khan",
    count: 5,
    time: "Monday, 6:20 pm",
    type: "video",
    iconColor: "green",
    Image: IMAGES.profile3Icon, // ✅ direct use, no require()

  },
  {
    id: 4,
    name: "Tariq",
    count: 3,
    time: "Yesterday, 7:00 pm",
    type: "call-received",
    iconColor: "green",
    Image: IMAGES.profile4Icon, // ✅ direct use, no require()

  },
  {
    id: 5,
    name: "Noor",
    count: 1,
    time: "Today, 2:45 pm",
    type: "video",
    iconColor: "red",
    Image: IMAGES.profile5Icon, // ✅ direct use, no require()

  },
  
];

export default CallsList;
