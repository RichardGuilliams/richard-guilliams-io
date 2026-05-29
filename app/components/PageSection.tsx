import { H } from 'rg-compy-client';
import { Exists } from 'rg-compy-client';

export default function PageSection({ h, content, classname }){
	return(
		<div className={classname}>
			<H type={h.type} text={h.text} classname={h.classname}/>
			{Exists(content)}
		</div>	
	)
}
