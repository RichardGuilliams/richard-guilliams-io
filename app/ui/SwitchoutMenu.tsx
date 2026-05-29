import  { Icon, Style } from './ui';

export default function SwitchoutMenu(){
	return(
		<nav className={'z-1 absolute'}>
			<input className='hidden' type='checkbox' id='menu'/> 
			<label className='absolute' htmlFor='menu'>
				<Icon.Menu svgClass={Style.Svg} pathClass={Style.Path}/>	
			</label>
			<label htmlFor='menu'>
				<div className={'z-2 bg-[rgba(0,0,0,.5)] absolute w-[100dvw] h-[100dvh]'}>

				</div>
			</label>
		</nav>
	)
}
