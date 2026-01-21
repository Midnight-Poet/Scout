import { RiMenu5Fill } from 'react-icons/ri';
import { BsBell } from 'react-icons/bs';
import profile from '../assets/Profile.png';

export let Topnav = (props) => {
	return (
		<nav className='flex items-center fixed top-2 z-99 gap-3 sm:w-[94%] md:w-[82%] w-[96%] justify-self-center rounded-full shadow-2xl  px-3 bg-white'>
			<div className='block md:hidden text-3xl'>
				<RiMenu5Fill />
			</div>
			<h4 className='text-2xl font-medium'>{props.header}</h4>
			<ul className='flex items-center gap-3 ml-auto'>
				<li
					className={`capitalize text-sm py-1 px-3 font-medium rounded-full text-white ${
						props.membership == 'normal' ? 'bg-dark-black-400' : props.membership == 
                         'advanced' ? 'bg-primary-300' : 'bg-primary-500'
					}`}
				>
					{props.membership} membership
				</li>
				<li className='text-2xl'>
					<BsBell />
				</li>
				<li>
					<img src={profile} className='w-8' />
				</li>
			</ul>
		</nav>
	);
};
