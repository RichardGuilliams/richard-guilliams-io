import { Link } from './ui'
import Append from '../methods/Append';

export default function Button({content, href, className}){
	const sizing = Append.start('mx-4 mt-4 px-7 py-2.25');
	const font = Append.end('font-semibold text-white');
	const bg = Append.end('bg-[var(--secondary)]');
	const hover = Append.end("hover:bg-[var(--hover)]");
	const alignment = Append.end('flex items-center justify-center z-1')
	const linkStyle = sizing + font + bg + hover + alignment;

	return (
    		<Link href="/contact" className={linkStyle + Append.end(className)}>{content}</Link>
  	);
}
