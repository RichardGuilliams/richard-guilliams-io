import { Icon, Style } from './ui';

const Footer = ({}) => {
	return(
		<footer className={`flex items-center p-4 justify-between bg-[var(--background)] border-t-[var(--primary)] border-t-[2px] bottom-[0]`}>
			<div className={`text-[var(--text)]`}>Richard Guilliams IO | Copyright 2026</div>
			<div>
				<Icon.FacebookCircle svgClass={Style.Svg} pathClass={Style.Path}/>
			</div>
		</footer>
	)
}

export default Footer;
