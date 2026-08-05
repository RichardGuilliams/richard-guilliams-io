import { ReactNode } from 'react'
import { H } from 'rgcompy';
import { Exists } from 'rgcompy';

type PageSectionProps = {
	h: {
		type: HeadingLevel;
		text: string;
		classname: string;
	};
	content: ReactNode;
	classname: string;
}

type HeadingLevel = 1 | 2 | 3 | 4 | 5 | 6;

export default function PageSection({ h, content, classname }: PageSectionProps){
	return(
		<div className={classname}>
			<H type={h.type} text={h.text} classname={h.classname}/>
			{Exists(content)}
		</div>	
	)
}
