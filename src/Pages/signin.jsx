import { Link } from 'react-router-dom';
import logo from '../assets/signuplogo.png';
import { FcGoogle } from 'react-icons/fc';
import { createRef, useEffect, useRef, useState } from 'react';

let login = createRef();
let register = createRef();
export let Loginpage = () => {
	let div = useRef();
	let [content, setContent] = useState(<Login />);
	let btns;
	useEffect(() => {
		btns = div.current.children;
	});
	let transfer = (e) => {
		Object.values(btns).map((items) => {
			items.className = '';
		});
		e.target.className = 'active-btn';
		e.target.innerText == 'Register'
			? setContent(<Newacct />)
			: setContent(<Login />);
	};
	return (
		<main className='flex justify-between items-start overflow-hidden h-screen'>
			<section className='w-full md:w-1/2 mt-10 px-5 sm:-0'>
				<div
					ref={div}
					className='h-max flex items-center justify-center justify-self-center rounded-full w-[90%] sm:w-2/3 md:w-1/2 p-1 bg-dark-black-200 [&>button]:w-1/2 [&>button]:outline-none [&>button]:capitalize [&>button]:py-1 [&>button]:rounded-full [&>button]:text-dark-black-700 [&>button]:hover:text-black [&>button]:transition [&>button]:duration-500 [&>button]:cursor-pointer [&>button]:text-lg'
				>
					<button
						className='active-btn'
						ref={login}
						onClick={(e) => {
							transfer(e);
						}}
					>
						log in
					</button>
					<button
						ref={register}
						onClick={(e) => {
							transfer(e);
						}}
					>
						register
					</button>
				</div>
				<div className='flex items-center h-[80vh] mt-auto mb-auto justify-center'>
					{content}
				</div>
			</section>
			<section className='hidden h-screen md:flex items-center justify-center rounded-bl-xl rounded-tl-xl w-1/2 bg-primary-800'>
				<img src={logo} alt='' />
			</section>
		</main>
	);
};
let Login = () => {
	return (
		<div className='justify-self-center w-full sm:w-5/6 md:w-1/2 transition duration-500'>
			<div className='text-center my-5'>
				<h2>Welcome back...</h2>
				<p className='text-sm text-dark-black-500'>
					Enter your details below
				</p>
			</div>
			<div className='mt-5'>
				<div className='w-full p-2 mt-2 bg-dark-black-200 border border-dark-black-400 py-2 rounded-lg'>
					<input type='email' name='' placeholder='Email' />
				</div>
				<div className='w-full p-2  mt-2 bg-dark-black-200 border border-dark-black-400 py-2 rounded-lg'>
					<input type='number' name='' placeholder='Password' />
				</div>
			</div>
			<p className='text-right text-dark-black-500 text-sm my-3'>
				Forgot your password?
			</p>
			<div>
				<Link to={'/dashboard'}>
					<button className='w-full py-2 px-3 cursor-pointer bg-primary-800 text-white text-center rounded-full'>
						Log In
					</button>
				</Link>
			</div>

			<p className='w-full text-center my-5 text-dark-black-500 px-2 text-base before:absolute before:border-t-dark-black-300 dark:before:border-t-white before:border-t before:w-full before:left-0 before:top-[50%] before:-z-10 relative dark:bg-'>
				<span className='dark:bg-black p-2 bg-white'>
					or continure with
				</span>
			</p>
			<div>
				<button className='flex font-semibold items-center justify-center w-full border py-2 px-3 rounded-full gap-1'>
					<FcGoogle className='text-2xl' />
					Google
				</button>
			</div>
			<p className='mt-5 text-center'>
				Don't have an account?{' '}
				<a
					className='text-green-700 cursor-pointer'
					onClick={() => {
						register.current.click();
					}}
				>
					Signup
				</a>{' '}
			</p>
		</div>
	);
};

let Newacct = () => {
	return (
		<div className='justify-self-center w-full sm:w-5/6 md:w-1/2 transition duration-500'>
			<div className='text-center my-5'>
				<h2>Welcome To Scout</h2>
				<p className='text-sm text-dark-black-500'>
					Fill out the form below to start Scouting!
				</p>
			</div>
			<div className='mt-5'>
				<div className='w-full p-2 mt-2 bg-dark-black-200 border border-dark-black-400 py-2 rounded-lg'>
					<input type='email' name='' placeholder='Email' />
				</div>
				<div className='w-full p-2  mt-2 bg-dark-black-200 border border-dark-black-400 py-2 rounded-lg'>
					<input type='Full Name' name='' placeholder='Full Name' />
				</div>
				<div className='w-full p-2  mt-2 bg-dark-black-200 border border-dark-black-400 py-2 rounded-lg'>
					<input type='password' name='' placeholder='Password' />
				</div>
				<div className='w-full p-2  mt-2 bg-dark-black-200 border border-dark-black-400 py-2 rounded-lg'>
					<input
						type='password'
						name=''
						placeholder='Confirm Password'
					/>
				</div>
			</div>
			<p className='text-right text-dark-black-500 text-sm my-3'>
				Forgot your password?
			</p>
			<div>
				<Link to={'/dashboard'}>
					<button className='w-full py-2 px-3 cursor-pointer bg-primary-800 text-white text-center rounded-full'>
						Sign Up
					</button>
				</Link>
			</div>

			<p className='w-full text-center my-5 text-dark-black-500 px-2 text-base before:absolute before:border-t-dark-black-300 dark:before:border-t-white before:border-t before:w-full before:left-0 before:top-[50%] before:-z-10 relative dark:bg-'>
				<span className='dark:bg-black p-2 bg-white'>
					or continure with
				</span>
			</p>
			<div>
				<button className='flex font-semibold items-center justify-center w-full border py-2 px-3 rounded-full gap-1'>
					<FcGoogle className='text-2xl' />
					Google
				</button>
			</div>
			<p className='mt-5 text-center'>
				Already have an account?{' '}
				<a
					className='text-green-700 cursor-pointer'
					onClick={() => {
						login.current.click();
					}}
				>
					Login
				</a>{' '}
			</p>
		</div>
	);
};
