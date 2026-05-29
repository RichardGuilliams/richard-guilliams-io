import { Image, Nav } from './ui';
import Append from '../methods/Append';

export default function Header(){
	return(
		<header className={`absolute p-2 min-w-[100dvw] bg-none flex justify-between border-b-[2px] border-b-[var(--primary)]`}>
			<Image className='z-1 m-1' width='50' height='50' alt={'logo'} src={'/images/Logo.png'}/>
			<Nav/>
		</header>
	)
}
