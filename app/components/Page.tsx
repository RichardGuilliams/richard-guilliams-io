import { Header, Footer, Section, Background, Icon, Nav } from 'rg-compy-client';
import Style from './Style';

export default function Page({ content, background, container}){
	const classname = 'z-[4] min-w-[fit-content] bg-none navbar bg-none';
	const header = {classname: 'z-1 flex fixed justify-between items-center w-screen p-4 border-b-[2px] border-b-[var(--primary)] bg-[rgba(0,0,0,.65)]'}
	const image = {classname: 'w-[50px]', width:'30', height:'30', src:'/images/logo.png', alt:'richard guilliams io logo'}


	return(
		<div className={classname}>
			<Header 
				header={header}
				image={image}
				nav={
					<Nav 
						list={{ keyname: 'header-nav', items: NavItems }} 
						ul={{classname: 'header-link flex text-white mx-[2rem]'}} 
						nav={{ classname: '' }}
					/>
				}
			/>
			<Section 
				container={container}
				content={content}
				background={<BackgroundContent background={background}/>}
			/>
			<Footer classname={Style.Footer} content={<FooterContent/>}/>
		</div>
	)
}

const NavClass = 'text-white mx-3 border-b-[2px] border-b-[rgba(0,0,0,0)] hover:border-b-[2px] hover:text-[var(--primary)] hover:border-b-[var(--primary)] mb-[.5rem]'

const NavItems = [
	{ classname: NavClass, href:'/', text: 'Home' },
	{ classname: NavClass, href:'/services', text: 'Services' },
	{ classname: NavClass, href:'/about', text: 'About' },
	{ classname: NavClass, href:'/contact', text: 'Contact' },
	{ classname: NavClass, href:'/test', text: 'Test' }
]

const BackgroundContent = ({background}) => {
	if(!background || background == '') background = '/images/colorful-matrix.jpg';
	return(
		<Background 
			container={{ classname: 'top-0 fixed w-screen h-screen' }}
			image={{ classname: 'object-fit -z-2', src: background, alt: 'matrix background' }}
			overlay={{ classname: '' }}

		/>	
	)
}

const FooterContent = () => {
	return(
		<div className={'border-t-[2px] border-t-[var(--primary)] bottom-0 bg-[rgba(0,0,0,.65)] absolute flex flex-column justify-between items-center px-4 py-2 w-screen'}>
			<p className={'text-white'}>Richard Guilliams IO | Copyright 2026</p>
			<Icon.FacebookCircle svg={{classname: 'z-2 w-15 h-15 fill-[var(--primary)] hover:fill-[var(--primary-hover)]'}} path={{classname: ''}}/>
		</div>
	)
}
