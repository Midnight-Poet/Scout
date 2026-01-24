import { RiMenu5Fill } from 'react-icons/ri';
import { BsBell } from 'react-icons/bs';
import profile from '../assets/Profile.png';
import { HiOutlineMagnifyingGlass } from 'react-icons/hi2';
import { FaAngleDown } from 'react-icons/fa6';

export let Topnav = (props) => {
	return (
		<nav className='flex items-center justify-between fixed z-40 top-0 sm:w-[94%] md:w-[84%] w-full shadow-2xl  px-8 py-3 bg-white'>
			<div className='block md:hidden text-3xl'>
				<RiMenu5Fill />
			</div>
			<h4 className='text-2xl font-medium'>{props.header}</h4>
			{/* <ul className='flex items-center gap-3 ml-auto'>
				<li className='text-2xl'>
					<BsBell />
				</li>
				<li>
					<div>
						<img src={profile} className='w-8' />
					</div>
				</li>
			</ul> */}

			<div className='flex items-center gap-2  w-1/3 shadow-cover border rounded-full py-2 px-3'>
				<HiOutlineMagnifyingGlass className='text-dark-black-500 text-2xl' />
				<input
					type='text'
					className='outline-none '
					placeholder='Search...'
				/>
			</div>
			<div className='flex items-center gap-3'>
				{/* <div>
					<BsBell className='text-2xl' />
				</div> */}
				<div className='flex items-center gap-2'>
					<div>
						<img src={profile} className='w-8' />
					</div>
					<h5 className='flex items-center gap-2 leading-none'>
						John Doe{' '}
						<p className='px-1.5 py-1 leading-none rounded-sm  bg-blue-500 text-white text-medium text-sm'>
							PRO
						</p>{' '}
					</h5>
					<FaAngleDown />
				</div>
			</div>
		</nav>
	);
};
