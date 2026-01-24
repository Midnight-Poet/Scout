import { Topnav } from '../Components/topnav';
import { useEffect, useLayoutEffect, useRef } from 'react';
import gsap from 'gsap';
import ScrollTrigger from 'gsap/ScrollTrigger';
import { housingData } from '../Arrays/lodgeList';
import { HousingCard } from '../Components/Dashboardcomponents/card';

gsap.registerPlugin(ScrollTrigger);

export let Dashboard = () => {
	const wrapperRef = useRef();
	const pinRef = useRef();
	const overlayRef = useRef();

	useEffect(() => {
		let items = wrapperRef.current.children;
		gsap.set(items[1], {
			y: '80vh',
		});

		let tl1 = gsap.timeline({
			scrollTrigger: {
				trigger: pinRef.current,
				start: 'center top',
				end: 'bottom center',
				pin: true,
				scrub: 2,
				pinSpacing: true,
			},
		});
		tl1.to(items[0], {
			duration: 1,
		});
		let tl = gsap.timeline({
			scrollTrigger: {
				trigger: wrapperRef.current,
				start: 'top top',
				end: 'bottom center',
				scrub: 2,
				// pinSpacing: true,
			},
		});

		tl.to(items[1], {
			y: '0%',
			duration: 1,
		});
		return () => {
			ScrollTrigger.getAll().forEach((trigger) => trigger.kill());
		};
	}, []);

	return (
		<main className='w-[84%] border-2 relative'>
			<Topnav header={'Dashboard'} membership='premium' />
			<section
				ref={wrapperRef}
				className='relative w-full [&>div]:w-full'
			>
				<div className='flex w-full relative h-screen' ref={pinRef}>
					<iframe
						src='https://www.google.com/maps/embed?pb=!1m14!1m12!1m3!1d50749219.24309286!2d81.36062428918416!3d22.355849092253177!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!5e0!3m2!1sen!2sng!4v1767524665180!5m2!1sen!2sng'
						className='w-full panel-1'
						// allowfullscreen=''
						loading='lazy'
						// referrerpolicy='no-referrer-when-downgrade'
					></iframe>
				</div>
				<div
					className='top-0 bg-white p-5 absolute z-20  pt-16 rounded-t-[60px]'
					ref={overlayRef}
				>
					<div className='flex  justify-between flex-wrap'>
						{housingData.map((items) => {
							return (
								<HousingCard
									imageUrl={items.imageUrl}
									name={items.name}
									price={items.price}
									amenities={items.amenities}
									details={items.details}
								/>
							);
						})}
					</div>
				</div>
			</section>
		</main>
	);
};
