import { H } from 'rgcompy';
import { Exists } from 'rgcompy';

export default function PageSection({ h, content, classname }){
	return(
		<div className={classname}>
			<H type={h.type} text={h.text} classname={h.classname}/>
			{Exists(content)}
		</div>	
	)
}
