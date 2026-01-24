import './App.css';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { Dashboard } from './Pages/dashboard';
import { SideNav } from './Components/sideNav';
import { Settings } from './Pages/settings';
import { Mapview } from './Pages/mapview';
import { Messages } from './Pages/messages';
import { Loginpage } from './Pages/signin';
import { Navigation } from './navigation';

function App() {
	return (
		<div className='App'>
			<Router>
				<Routes>
					
					<Route path='/' element={<Navigation />} />
					<Route path='/signin' element={<Loginpage />} />
					<Route element={<SideNav />}>
						<Route path='/dashboard' element={<Dashboard />} />
						<Route path='/mapview' element={<Mapview />} />
						<Route path='/settings' element={<Settings />} />
						<Route path='/messages' element={<Messages />} />
					</Route>
				</Routes>
			</Router>
		</div>
	);
}

export default App;
