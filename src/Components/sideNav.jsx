import { Outlet, Link } from 'react-router-dom';
import { CiGrid42, CiChat1 } from 'react-icons/ci';
import { IoSettingsOutline, IoBriefcaseOutline } from 'react-icons/io5';
import { IoMdGlobe } from 'react-icons/io';
import { LuMapPinHouse } from 'react-icons/lu';
import { CiCircleQuestion, CiUser } from 'react-icons/ci';
import { RiToolsLine } from 'react-icons/ri';
import { BsGrid } from 'react-icons/bs';
import { useState } from 'react';
import logo from '../assets/logo.png';

export let SideNav = () => {
	let [locate, setLocation] = useState();
	let set = () => {
		setLocation(location.pathname);
	};
	let navItems = {
		main: [
			{ name: 'overview', link: '/dashboard', icon: <BsGrid /> },
			{
				name: 'explore map',
				link: '/mapview',
				icon: <IoMdGlobe />,
			},
			{
				name: 'inbox',
				link: '/messages',
				icon: <CiChat1 />,
			},
		],
		marketplace: [
			{
				name: 'Services',
				link: '/services/business',
				icon: <IoBriefcaseOutline />,
			},
			{
				name: 'professionals',
				link: '/services/handyman',
				icon: <RiToolsLine />,
			},
		],
		'account & help': [
			{
				name: 'My Account',
				link: '/profile',
				icon: <CiUser />,
			},
			{
				name: 'setttings',
				link: '/settings',
				icon: <IoSettingsOutline />,
			},
			{
				name: 'Help Center',
				link: '/support',
				icon: <CiCircleQuestion />,
			},
		],
	};
	return (
		<main className='flex w-full min-h-svh bg-dark-black-100'>
			<div className='relative  w-[16%] bg-transparent hidden md:block'>
				<nav className='bg-white min-h-full w-[16%] z-50 shadow-cover2 fixed left-0 p-0 overflow-auto'>
					<div className='w-full p-5'>
						<img src={logo} className='w-[90%]' />
					</div>
					<ul className=' overflow-auto'>
						{Object.keys(navItems).map((items, i) => {
							return (
								<div className='mb-4'>
									<h6 className='uppercase font-semibold text-xs text-dark-black-500 px-5 py-2'>{items}</h6>
									<ul>
										{navItems[items].map((inner) => {
											return (
												<Link
													to={inner.link}
													onClick={set}
												>
													<li
														className={`
                                                        ${
															location.pathname ==
															`${inner.link}`
																? 'bg-primary-50 border-r-primary-500 text-3xl text-primary-500'
																: null
														}
                                                        flex mt-1 items-center border-r-3 border-transparent gap-2 capitalize  py-3 px-8 w-full text-base cursor-pointer transition duration-500 hover:bg-primary-50 hover:border-r-primary-500 hover:text-primary-500 dark:hover:bg-dark-black-800  dark:hover:text-white 
                                                        `}
													>
														<span className='text-2xl'>
															{inner.icon}
														</span>
														{inner.name}
													</li>
												</Link>
											);
										})}
									</ul>
								</div>
							);
						})}
					</ul>
				</nav>
			</div>
			<Outlet />
		</main>
	);
};
