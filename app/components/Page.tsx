import { JSX, ReactNode, ElementType } from 'react';
import { Header, Footer, Section, Background, Icon, Nav, NavList } from 'rgcompy';
import Style from './Style';

const containerProps = {
	classname: 'z-1 flex fixed justify-between items-center w-screen p-4 border-b-[2px] border-b-[var(--primary)] bg-[rgba(0,0,0,.65)]'
}

const headerProps = {
	content: {
		text: 'Richard Guilliams IO',
		classname: 'text-[var(--primary)] text-[1.5rem]', 
		logo: 'flex'
	},
	logo: '',
	container: { classname: 'logo-container' }
}

const imageProps = {
	classname: 'w-[50px]', 
	width:30, 
	height:30, 
	src:'/images/Logo.png', 
	alt:'richard guilliams io logo'
}

const NavClass = 'text-white mx-3 border-b-[2px] border-b-[rgba(0,0,0,0)] hover:border-b-[2px] hover:text-[var(--primary)] hover:border-b-[var(--primary)] mb-[.5rem]'

const NavItems = [
	{ classname: NavClass, href:'/', text: 'Home' },
	{ classname: NavClass, href:'/portfolio', text: 'Portfolio' },
	{ classname: NavClass, href:'/about', text: 'About' },
	{ classname: NavClass, href:'/contact', text: 'Contact' }
]

const navListProps = {
	list: {
		keyname: 'header-nav',
		items: NavItems
	},
	ul:{ classname: 'header-link flex text-white mx-[2rem] desktop' }
}

const navProps = {
	classname: ''
}

const iconProps = {
	svg:{ classname: 'fill-[var(--primary)]' },
	path:{ classname: '' }

}

const divProps = {
	 classname: 'z-10 min-w-[fit-content] bg-none page bg-none' 
}


const mobileMenuProps = {
	classname: 'mobile mobile-menu',
	input: { classname: 'hidden', id: 'menu-toggle' },
	label: { classname: 'mobile-layout' },
	icon: {
		svg:{ classname: 'fill-[var(--primary)]' },
		path:{ classname: '' }
	}
}

const navigationProps = {
	navList: navListProps,
	nav: navProps,
	mobileMenu: mobileMenuProps
	
}

type PageProps = {
	content: any;
	container: {classname: string;}
	background?: string;
}

export default function Page({ content, background = '/images/colorful-matrix.jpg', container}: PageProps){
	console.log(container)
	return(
		<div className={divProps.classname}>
			<Header container={containerProps} header={headerProps} image={imageProps}
				nav={ <Nav {...navigationProps}/>}
			/>
			<div className=''>
				<div className='mobile-nav'>
					<label htmlFor={mobileMenuProps.input.id}>
						<Icon.ArrowRight svg={{ classname: 'fill-[var(--primary)]' }} path={{ classname: '' }}/>
					</label>
					<nav className='nav'>
						<NavList ul={{classname: '' }} list={{ items: NavItems, keyname: 'nav-item-'}}/>
					</nav>
				</div>
				<label htmlFor={mobileMenuProps.input.id} className='menu-toggle-active'/>
			</div>
			<Section container={container} button={undefined} content={content} background={<BackgroundContent background={background}/>}/>
			<Footer classname={Style.Footer} content={<FooterContent/>}/>
		</div>
	)
}

type BackgroundContentProps = {
	background: string;
}

const BackgroundContent = ({background}: BackgroundContentProps) => {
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
