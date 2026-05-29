import { Style } from './ui';
import Append from '../methods/Append';


export default function Section ({button, backgroundImage, content}){
	return(
		<div className={Append.start(Style.Sizing) + ' ' + 'h-[90dvh] m-auto'}>
			{backgroundImage ? backgroundImage : null}
			{content ? content : null}
			{button ? button : null}
		</div>
	)
}
