import profile from '../assets/Profile.png';

export let conversation = [
	{
		txt1: { texter: 'user', time: '9:04am', message: 'hey' },
		txt2: { texter: 'foreign', time: '9:10am', message: 'hi' },
		txt3: { texter: 'user', time: '9:15am', message: 'how are u' },
		txt4: { texter: 'user', time: '9:16am', message: 'i want it' },
		txt5: { texter: 'foreign', time: '9:30am', message: 'good' },
	},
];
let keys = Object.keys(conversation[0]);
let values = Object.values(conversation[0]);

export let messenger = [
	{
		imageUrl: profile,
		name: 'John Doe',
		title: 'landlord',
		latestMessenger: keys[keys.length - 1] == 'user' ? 'You:' : 'idk',
		latestMessage: values[keys.length - 1].message,
		latestMessageTime: values[keys.length - 1].time,
		unread: '',
	},
];
