import { FaLightbulb, FaShieldAlt, FaWifi } from 'react-icons/fa';
import { IoWater } from 'react-icons/io5';
import { GiRegeneration } from 'react-icons/gi';
import { CiLocationOn } from 'react-icons/ci';
import { MdVerified } from 'react-icons/md';
import { TbCurrencyNaira } from 'react-icons/tb';

let numberSlicer = (num) => {
	let length = num.toString().split('');
	let newarr = [];
	let finalArr = [];
	for (let i = length.length - 1; i >= 0; i--) {
		let hey;
		length.length % 3 == 0 ? (hey = i % 3) : (hey = (i + 1) % 3);

		if (hey === 0) {
			newarr.push(length[i]);
			newarr.push(',');
		} else {
			newarr.push(length[i]);
		}
	}
	// for (let i = newarr.length - 1; i >= 0; i--) {
	// 	finalArr.push(newarr[i]);
	// }
	finalArr = newarr.reverse();
	finalArr[0] == ',' ? finalArr.shift() : null;
	finalArr[finalArr.length - 1] == ',' ? finalArr.pop() : null;
	let newString = finalArr.join('');
	return newString;
};
let numberShorter = (num) => {
	let number = num.toString().split('');
	// let t
	// number.length % 3 == 0 ? t = true : t= false
	let t = number.length % 3;
	let newnum = number.filter((value, i) => {
		if (t == 0) {
			return i > 2;
		} else if (t == 1) {
			return i > 0;
		} else {
			return i > 1;
		}
	});
	let res = number.filter((value, i) => {
		if (t == 0) {
			return i < 3;
		} else if (t == 1) {
			return i < 1;
		} else {
			return i < 2;
		}
	});
	let value;
	newnum.length == 3
		? (value = 'K')
		: newnum.length == 6
		? (value = 'M')
		: null;
	let string = res.join('') + value;
	return string;
};
export let HousingCard = (args) => {
	return (
		<div className='w-full mb-5 flex flex-col sm:w-[49%] md:w-[32%]  border-dark-black-600 shadow-cover p-4 rounded-xl'>
			<div
				className='w-full h-80 rounded-xl bg-center bg-cover'
				style={{ backgroundImage: `url(${args.imageUrl})` }}
			></div>
			{/* <img src={args.imageUrl} className='rounded-xl' /> */}
			<div className='mt-5'>
				<h2>{args.name}</h2>
				<p className='text-base text-dark-black-700 mt-3'>
					{args.details}
				</p>
			</div>
			<div className='flex items-center gap-2 flex-wrap my-3'>
				{args.amenities.map((items) => {
					return (
						<div className='flex items-center justify-between gap-2 py-1 px-2 bg-dark-black-200 rounded-full text-primary-500'>
							<h6>{items}</h6>
							{items == '24/7 power' ? (
								<FaLightbulb className='text-2lg' />
							) : items == 'Water supply' ? (
								<IoWater className='text-2lg' />
							) : items == 'Backup power' ? (
								<GiRegeneration className='text-2lg' />
							) : items == 'Security' ? (
								<FaShieldAlt className='text-2lg' />
							) : (
								<FaWifi className='text-2lg' />
							)}
						</div>
					);
				})}
			</div>
			<div className='flex items-center justify-between mt-auto '>
				<div>
					<p className='text-sm font-semibold text-primary-500'>
						Price:
					</p>
					<h6 className='font-medium flex items-center'>
						<TbCurrencyNaira className='text-2lg' />
						{numberSlicer(args.price)}
					</h6>
				</div>
				<a href='#'>
					<button className='px-3 py-2 rounded-2xl bg-dark-black-500 text-white text-base capitalize'>
						View lodge Details
					</button>
				</a>
			</div>
		</div>
	);
};

export let HousingCard2 = (args) => {
	return (
		<div className='flex gap-2 mr-4 p-2 bg-white rounded-lg min-w-[80%] sm:min-w-[40%] md:min-w-[30%]'>
			<div
				className='w-48 h-full rounded-xl bg-center bg-cover'
				style={{ backgroundImage: `url(${args.imageUrl})` }}
			></div>
			<div className='flex flex-col gap-1'>
				<h6 className='text-sm w-full font-semibold flex'>
					{args.name}
					{/* {args.verified ? <MdVerified /> : null} */}
				</h6>
				<p className='text-lg font-semibold flex items-center'>
					<TbCurrencyNaira className='text-2lg' />
					{numberShorter(args.price)}
					<span className='text-sm text-dark-black-400'>/yr</span>
				</p>
				<p className='flex items-center gap-1 mt-auto'>
					<CiLocationOn className='text-lg text-primary-800' />
					{args.distance}km to gate
				</p>
				<div className='py-1 mt-auto px-3 rounded-full bg-primary-500 text-white w-max '>
					<span>Available now</span>
				</div>
			</div>
		</div>
	);
};
