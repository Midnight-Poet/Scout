import { housingData } from '../Arrays/lodgeList';
import { HousingCard2 } from '../Components/Dashboardcomponents/card';
import { Topnav } from '../Components/topnav';
import { Map, MapControls } from '../Components/ui/map';
import { MdVerified } from 'react-icons/md';
import { HiOutlineMagnifyingGlass } from 'react-icons/hi2';
import { RxSwitch } from 'react-icons/rx';

const containerStyle = {
	width: '100%',
	height: '450px',
};
const location = {
	lat: 9.6139,
	lng: 6.5569,
};
export let Mapview = () => {
	return (
		<main className='w-[84%] relative'>
			<Topnav header={'Map view'} />
			{/* <Card className='h-[300px] p-0 overflow-hidden'> */}
			<Map
				onLoad={(e) => {
					const map = e.target;

					map.setLayoutProperty('poi-label', 'visibility', 'visible');
					map.setLayoutProperty(
						'road-label',
						'visibility',
						'visible'
					);
				}}
				center={location}
				zoom={14}
				mapStyle='https://tiles.openfreemap.org/styles/liberty'
			>
				<MapControls />
			</Map>
			{/* </Card> */}
			<div className='absolute z-99999 bottom-0 w-full flex flex-col pb-3 '>
				<div className='flex justify-between overflow-auto mt-auto pl-5 [&::-webkit-scrollbar]:hidden'>
					{housingData.map((items) => {
						return (
							<HousingCard2
								imageUrl={items.imageUrl}
								name={items.name}
								price={items.price}
							/>
						);
					})}
				</div>
			</div>
			<div className='md:w-[30%] sm:w-[40%] w-[90%] absolute z-99999 top-25 sm:top-5 md:top-0 left-5 bg-white shadow-2xl border border-dark-black-200 mt-[10%] rounded-2xl p-3'>
				<div>
					<div className='flex items-center gap-2 border rounded-full py-2 px-3'>
						<HiOutlineMagnifyingGlass className='text-dark-black-500 text-2xl' />
						<input
							type='text'
							className='outline-none '
							placeholder='Search for a Lodge...'
						/>
					</div>
					<div className='mt-5 flex items-center gap-2'>
						<div className='py-1 px-2 rounded-xl border '>
							<select name='' className='capitalize'>
								<option value=''>price range</option>
							</select>
						</div>
						<div className='py-1 px-2 rounded-xl border '>
							<select name='' className='capitalize'>
								<option value=''>bedrooms</option>
							</select>
						</div>
					</div>
					<div className='flex gap-1 items-center mt-5'>
						<MdVerified className='text-2xl text-green-500' />
						<p className='capitalize text-lg'>verified only</p>
						<RxSwitch className='ml-3 text-dark-black-500 text-3xl' />
					</div>
				</div>
			</div>
		</main>
	);
};
