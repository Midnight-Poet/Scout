import { conversation, messenger } from '../Arrays/conversation';
import { Topnav } from '../Components/topnav';
import { HiOutlineMagnifyingGlass } from 'react-icons/hi2';
import { GoPaperclip } from 'react-icons/go';
import { BsEmojiSmile } from 'react-icons/bs';
import { FaPaperPlane } from 'react-icons/fa';

export let Messages = () => {
	return (
		<main className='w-[84%] relative'>
			<Topnav header={'Messages'} />
			<section className='flex items-start mt-25 bg-white border shadow-cover w-[95%] rounded-2xl h-[80%] justify-self-center'>
				<div className='md:w-2/6 sm:w-3/6 w-full border-r h-full'>
					<div className='p-5'>
						<h2>chats</h2>

						<div className='flex items-center gap-2 my-5 w-full border rounded-lg py-2 px-3'>
							<HiOutlineMagnifyingGlass className='text-dark-black-500 text-2xl' />
							<input
								type='text'
								className='outline-none '
								placeholder='Search for a Lodge...'
							/>
						</div>
					</div>

					<div>
						{messenger.map((item) => {
							return (
								<div className='flex items-center gap-3 py-3 px-5 bg-dark-black-50 border-l-2 border-primary-500'>
									<img src={item.imageUrl} className='w-10' />
									<div>
										<h6 className='font-semibold items-center flex gap-2'>
											{item.name}
											<span className='font-normal text-sm border border-green-100 px-1 rounded-sm bg-green-50'>
												{item.title}
											</span>
										</h6>
										<p>{item.latestMessage}</p>
									</div>
									<div className='ml-auto'>
										<span>{item.latestMessageTime}</span>
										<span>{item.unread}</span>
									</div>
								</div>
							);
						})}
					</div>
				</div>

				<div className='w-4/6 h-full relative sm:flex flex-col hidden'>
					<div className='flex items-center gap-3 px-5 py-3 shadow-lg w-full'>
						<img src={messenger[0].imageUrl} className='w-12' />

						<div>
							<h4 className='leading-0 '>{messenger[0].name}</h4>
							<div className='flex gap-1 text-green-500 items-center'>
								<div className='h-2 w-2 rounded-full bg-green-500'></div>
								Online
							</div>
						</div>
					</div>
					<div className='flex justify-end py-3 px-5 flex-col h-full bg-dark-black-100'>
						<div className='flex flex-col-reverse'>
							{conversation.map((convo) => {
								let arr = Object.values(convo);
								return arr.map((items, i) => {
									return (
										// {
										//     convo
										// }
										<div className='mb-1'>
											<div
												className={
													items.texter == 'foreign'
														? 'w-max mr-auto bg-white shadow-lg rounded-full rounded-bl-none px-2.5 py-1'
														: 'w-max ml-auto bg-white shadow-lg rounded-full rounded-br-none px-2.5 py-1'
												}
											>
												<p>
													{items.message}
													{/* <br /> */}
												</p>
												{/* {arr[i - 1] &&
												arr[i - 1].texter ==
													items.texter ? (
													''
												) : ( */}
												{/* )} */}
											</div>

											<p className={` text-xs text-dark-black-600 leading-0 my-2 ${items.texter == 'foreign' ? 'text-left' : 'text-right'}`}>
												{items.time}
											</p>
										</div>
									);
								});
							})}
						</div>
					</div>
					<div className='flex items-center gap-5 px-5 w-full'>
						<GoPaperclip className='text-2xl' />
						<div className='flex items-center justify-between my-5 w-full border rounded-lg py-2 px-3'>
							<input
								type='text'
								className='outline-none w-5/6'
								placeholder='Search for a Lodge...'
							/>
							<BsEmojiSmile className='text-dark-black-500 text-2xl' />
						</div>
						<div className='bg-primary-500 text-white p-3 rounded-full text-center'>
							<FaPaperPlane />
						</div>
					</div>
				</div>
			</section>
		</main>
	);
};
