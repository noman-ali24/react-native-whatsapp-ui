import {IMAGES} from '../../assets';

const chatData = [
  {
    id: 1,
    name: 'Husain',
    timeStamp: '8:37 PM',
    message: 'Han bhai, sahi kaha tumne 👌',
    isRead: true,
    Image: IMAGES.profile1Icon,
    isOnline: true, // ✅ Online user
  },
  {
    id: 2,
    name: 'Raza',
    timeStamp: '9:15 AM',
    message: 'Kal ka plan confirm hai? 🧐',
    isRead: false,
    Image: IMAGES.profile2Icon,
    isOnline: false, // ✅ Offline user
    lastSeen: 'today at 10:45 PM', // ✅ Proper last seen
  },
  {
    id: 3,
    name: 'Khan',
    timeStamp: '11:45 AM',
    message: 'Presentation ready hai, relax 😌',
    isRead: true,
    Image: IMAGES.profile3Icon,
    isOnline: false,
    lastSeen: 'yesterday at 11:30 PM',
  },
  {
    id: 4,
    name: 'Tariq',
    timeStamp: '2:10 PM',
    message: 'Bhai chill, mai aa raha hu 😅',
    isRead: false,
    Image: IMAGES.profile4Icon,
    isOnline: true, // ✅ Online
  },
  {
    id: 5,
    name: 'Noor',
    timeStamp: '5:25 PM',
    message: 'Dinner ka kya scene hai aaj? 🍽️',
    isRead: true,
    Image: IMAGES.profile5Icon,
    isOnline: false,
    lastSeen: 'today at 6:30 PM',
  },
];

export {chatData};
