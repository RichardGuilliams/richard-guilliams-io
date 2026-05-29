import { Link } from './ui';
import Icon from './Icon';

/* Creating a transforming dropdown
 * We need a dropdown menu that changes according to wether the user is on a phone or a larger screen.
 * on larger screens the dropdown menu will appear as a normal website header nav. while in mobile or smaller screens, the menu will be a popup menu activated by clicking it.
 * */

const Nav = () => {
	const navStyle = 'z-[4] pt-4 min-w-[fit-content] ';
	const listStyle = 'flex';
	return (
		<nav className={navStyle + ' ' + 'navbar bg-none'}>

			<ul className={listStyle + ' ' + 'list'}>
				<NavLink text='Home' href='/'/>
				<NavLink text='Services' href='/services'/>
				<NavLink text='About' href='/about'/>
				<NavLink text='Contact' href='/contact'/>
				<NavLink text='Test' href='/test'/>
			</ul>
		</nav>
	) 
}

const NavLink = ({text, href}) => {
	const listStyle = 'text-white mx-3 hover:border-b-[2px] hover:text-[var(--primary)] hover:border-b-[var(--primary)] mb-[.5rem]';
	return(
		<li className={listStyle}>
			<Link href={href}>{text}</Link>	
		</li>
	)
}

export default Nav;
