import { Outlet, Link } from 'react-router-dom';
import { CiGrid42, CiChat1 } from 'react-icons/ci';
import { IoSettingsOutline, IoBriefcaseOutline } from 'react-icons/io5';
import { IoMdGlobe } from 'react-icons/io';
import { LuMapPinHouse } from 'react-icons/lu';
import { CiCircleAlert, CiUser } from 'react-icons/ci';
import { RiToolsLine } from 'react-icons/ri';
import { BsGrid } from "react-icons/bs";
import { useState } from 'react';

export let SideNav = () => {
	let [locate, setLocation] = useState()
	let set = () => {
		setLocation(location.pathname)
	}
	let navItems = {
		general: [
			{ name: 'dashboard', link: '/', icon: <BsGrid /> },
			{
				name: 'map view',
				link: '/mapview',
				icon: <IoMdGlobe />,
			},
			{
				name: 'messages',
				link: '/messages',
				icon: <CiChat1 />,
			},
		],
		services: [
			{
				name: 'Business',
				link: '/services/business',
				icon: <IoBriefcaseOutline />,
			},
			{
				name: 'handyman',
				link: '/services/handyman',
				icon: <RiToolsLine />,
			},
		],
		others: [
			{
				name: 'profile',
				link: '/profile',
				icon: <CiUser />,
			},
			{
				name: 'setttings',
				link: '/settings',
				icon: <IoSettingsOutline />,
			},
			{
				name: 'support',
				link: '/support',
				icon: <CiCircleAlert />,
			},
		],
	};
	return (
		<main className='flex w-full min-h-svh bg-dark-black-100'>
			<div className='relative w-59.25 bg-transparent hidden md:block'>
				<nav className='bg-white min-h-full min-w-50 z-50 shadow-cover2 fixed left-0 p-0'>
					<h5 className='logo font-bold text-2xl text-primary-800 p-3 mt-3 ml-5 flex  items-center gap-1'>
						<LuMapPinHouse className='text-3xl ' />
						Scout
					</h5>
					<ul className='mt-8'>
						{Object.keys(navItems).map((items) => {
							return (
								<ul>
									{navItems[items].map((inner) => {
										return (
											<Link to={inner.link} onClick={set}>
												<li
													className={`
                                                        ${
															location.pathname ==
															`${inner.link}`
																? 'bg-primary-50 border-r-primary-500 text-3xl text-primary-500'
																: null
														}
                                                        flex mt-3 items-center border-r-3 border-transparent gap-2 capitalize  py-3 px-8 w-full text-base cursor-pointer transition duration-500 hover:bg-primary-50 hover:border-r-primary-500 hover:text-primary-500 dark:hover:bg-dark-black-800  dark:hover:text-white 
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
							);
						})}
					</ul>
				</nav>
			</div>
			<Outlet />
		</main>
	);
};
