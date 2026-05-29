import { Style, Button } from './ui';
import Append from '../methods/Append';

export default function Card({container, h2, p, button, backgroundImage}){
	return(
		<div className={container ? container : Style.Card.Container}>
			<h2 className={h2.classname ? h2.classname : Style.H2}>{h2.text}</h2>
			<p className={p.classname ? p.classname : Style.P}>{p.text}</p>
			{button ? <Button href={button.href} content={button.text} classname={button.classname ? button.classname : null}/> : null}
		</div>
	)
}  
